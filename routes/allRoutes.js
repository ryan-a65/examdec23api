const express = require('express')
const userController = require('../controllers/userController')
const blogController = require('../controllers/blogController')
const authMiddleware = require('../middlewares/authMiddleware')
const router = new express.Router()

// auth routes
router.post('/register', userController.registerController)
router.post('/login', userController.loginController)

// blog routes
router.post('/blogs', authMiddleware, blogController.createBlogController)
router.get('/blogs', blogController.getAllBlogsController)
router.get('/blogs/:id', blogController.getSingleBlogController)
router.put('/blogs/:id', authMiddleware, blogController.updateBlogController)
router.delete('/blogs/:id', authMiddleware, blogController.deleteBlogController)
router.post('/blogs/:id/comments', authMiddleware, blogController.addCommentController)

module.exports = router
