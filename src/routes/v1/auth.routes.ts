import { Response, Request } from 'express'
import express from 'express'
import { authService } from '../..'
import { BadRequestError } from '../../error/BadRequestError'
import { EntityNotFoundError } from '../../error/EntityNotFoundError'
import { AuthController } from '../../controller/auth.controller'

const authRoutes = express.Router()

// Login
authRoutes.post('/login', AuthController.login)
authRoutes.post('/logout', AuthController.logout)

export default authRoutes
