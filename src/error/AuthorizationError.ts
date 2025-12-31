export class AuthorizationError extends Error {
  statusCode: number
  timestamp: number

  constructor(message: string) {
    super(message)
    this.name = 'AuthorizationError'
    this.statusCode = 403
    this.timestamp = Date.now()

    Error.captureStackTrace(this, this.constructor)
  }
}
