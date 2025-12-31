import { NextFunction, Request, Response } from 'express'
import { authService } from '..'
import { AuthenticationError } from '../error/AuthenticationError'

export const authenticatedRoute = async (req: Request, res: Response, next: NextFunction) => {
  const token = req.cookies?.auth

  if (!token) {
    throw new AuthenticationError('Session is invalid or has expired')
  }

  const isValid = await authService.isSessionValid(token)

  if (!isValid) {
    res.clearCookie('auth')
    throw new AuthenticationError('Session is invalid or has expired')
  }

  next()
}
