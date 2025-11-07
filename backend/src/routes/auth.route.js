import express from 'express'
import { login, logout, signup, updateProfile, checkAuth } from '../controllers/auth.controller.js'
import { protectedRoute } from '../middlewares/auth.middleware.js'
// import multer from 'multer'

const router = express.Router()

router.post('/signup', signup)

router.post('/login', login)

router.post('/logout', logout)

// const upload = multer({ storage: multer.memoryStorage() })

router.put('/update-profile', protectedRoute, updateProfile)

router.get('/check', protectedRoute, checkAuth)

export default router