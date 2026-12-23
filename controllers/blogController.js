const blogs = require('../models/blogModel')
const users = require('../models/userModel')

// create blog
exports.createBlogController = async (req, res, next) => {
    console.log("Inside createBlogController");
    try {
        const { title, content } = req.body || {}
        if (!title || !content) {
            return res.status(400).json({
                success: false,
                message: "Title and content are required",
                data: null
            })
        }

        const user = await users.findOne({ email: req.payload })
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized user",
                data: null
            })
        }

        const newBlog = await blogs.create({
            title,
            content,
            author: user._id
        })

        const populatedBlog = await blogs
            .findById(newBlog._id)
            .populate("author", "username email")

        res.status(201).json({
            success: true,
            message: "Blog created successfully",
            data: populatedBlog
        })
    } catch (error) {
        next(error)
    }
}

// get all blogs
exports.getAllBlogsController = async (req, res, next) => {
    console.log("Inside getAllBlogsController");
    try {
        const allBlogs = await blogs
            .find()
            .populate("author", "username email")
            .populate("comments.user", "username email")
            .sort({ createdAt: -1 })

        res.status(200).json({
            success: true,
            message: "Blogs fetched successfully",
            data: allBlogs
        })
    } catch (error) {
        next(error)
    }
}

// get single blog
exports.getSingleBlogController = async (req, res, next) => {
    console.log("Inside getSingleBlogController");
    try {
        const { id } = req.params
        const blog = await blogs
            .findById(id)
            .populate("author", "username email")
            .populate("comments.user", "username email")

        if (!blog) {
            return res.status(404).json({
                success: false,
                message: "Blog not found",
                data: null
            })
        }

        res.status(200).json({
            success: true,
            message: "Blog fetched successfully",
            data: blog
        })
    } catch (error) {
        next(error)
    }
}

// update blog (author only)
exports.updateBlogController = async (req, res, next) => {
    console.log("Inside updateBlogController");
    try {
        const { id } = req.params
        const { title, content } = req.body || {}

        if (!title && !content) {
            return res.status(400).json({
                success: false,
                message: "Title or content is required to update",
                data: null
            })
        }

        const user = await users.findOne({ email: req.payload })
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized user",
                data: null
            })
        }

        const existingBlog = await blogs.findById(id)
        if (!existingBlog) {
            return res.status(404).json({
                success: false,
                message: "Blog not found",
                data: null
            })
        }

        if (existingBlog.author.toString() !== user._id.toString()) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized: Only author can update this blog",
                data: null
            })
        }

        existingBlog.title = title || existingBlog.title
        existingBlog.content = content || existingBlog.content
        await existingBlog.save()

        const updatedBlog = await blogs
            .findById(id)
            .populate("author", "username email")
            .populate("comments.user", "username email")

        res.status(200).json({
            success: true,
            message: "Blog updated successfully",
            data: updatedBlog
        })
    } catch (error) {
        next(error)
    }
}

// delete blog (author only)
exports.deleteBlogController = async (req, res, next) => {
    console.log("Inside deleteBlogController");
    try {
        const { id } = req.params

        const user = await users.findOne({ email: req.payload })
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized user",
                data: null
            })
        }

        const existingBlog = await blogs.findById(id)
        if (!existingBlog) {
            return res.status(404).json({
                success: false,
                message: "Blog not found",
                data: null
            })
        }

        if (existingBlog.author.toString() !== user._id.toString()) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized: Only author can delete this blog",
                data: null
            })
        }

        const deletedBlog = await blogs.findByIdAndDelete(id)

        res.status(200).json({
            success: true,
            message: "Blog deleted successfully",
            data: deletedBlog
        })
    } catch (error) {
        next(error)
    }
}

// add comment to blog
exports.addCommentController = async (req, res, next) => {
    console.log("Inside addCommentController");
    try {
        const { id } = req.params
        const { text } = req.body || {}

        if (!text) {
            return res.status(400).json({
                success: false,
                message: "Comment text is required",
                data: null
            })
        }

        const user = await users.findOne({ email: req.payload })
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized user",
                data: null
            })
        }

        const existingBlog = await blogs.findById(id)
        if (!existingBlog) {
            return res.status(404).json({
                success: false,
                message: "Blog not found",
                data: null
            })
        }

        existingBlog.comments.push({
            user: user._id,
            text
        })
        await existingBlog.save()

        const updatedBlog = await blogs
            .findById(id)
            .populate("author", "username email")
            .populate("comments.user", "username email")

        res.status(201).json({
            success: true,
            message: "Comment added successfully",
            data: updatedBlog
        })
    } catch (error) {
        next(error)
    }
}
