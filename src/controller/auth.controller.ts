import { Request, Response } from 'express'
import { authService } from '..'
import { BadRequestError } from '../error/BadRequestError'
import { EntityNotFoundError } from '../error/EntityNotFoundError'
import { InternalServerError } from '../error/InternalServerError'

export class AuthController {
  public static async login(req: Request, res: Response) {
    if (!req.body) {
      throw new BadRequestError('Request body is missing')
    }

    if (req.cookies?.auth) {
      throw new BadRequestError('Already logged in')
    }

    const { email, password } = req.body

    if (!email || !password) {
      throw new BadRequestError('Email and password are required')
    }

    try {
      const session = await authService.login(email, password)

      if (session) {
        res.cookie('auth', session.token, {
          httpOnly: true,
          sameSite: 'strict',
          path: '/',
          maxAge: session.expiresAt.getTime() - Date.now(),
        })

        return res.status(200).json({ message: 'Login successful' })
      }
    } catch (error) {
      if (error instanceof BadRequestError || error instanceof EntityNotFoundError) {
        throw error
      }

      if (error instanceof Error) {
        throw new InternalServerError(`Internal server error ${error.message}`)
      }

      throw new InternalServerError('Internal server error')
    }

    throw new BadRequestError('Invalid email or password')
  }

  public static async logout(req: Request, res: Response) {
    const token = req.cookies?.auth

    if (!token) {
      throw new BadRequestError('Not logged in')
    }

    try {
      res.clearCookie('auth', { path: '/' })
      return res.status(200).json({ message: 'Logout successful' })
    } catch (error) {
      if (error instanceof Error) {
        throw new InternalServerError(`Internal server error ${error.message}`)
      }

      throw new InternalServerError('Internal server error')
    }
  }
}
