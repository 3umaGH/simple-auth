import { Request, Response, NextFunction } from 'express'
import { authService } from '..'
import { AuthorizationError } from '../error/AuthorizationError'

export const authenticatedRoute = async (req: Request, res: Response, next: NextFunction) => {
  const token = req.cookies?.auth

  if (!token) {
    throw new AuthorizationError('Unauthorized')
  }

  const isValid = await authService.isSessionValid(token)

  if (!isValid) {
    res.clearCookie('auth')
    throw new AuthorizationError('Unauthorized')
  }

  next()
}
