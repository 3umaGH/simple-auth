export class AuthenticationError extends Error {
  statusCode: number
  timestamp: number

  constructor(message: string) {
    super(message)
    this.name = 'AuthenticationError'
    this.statusCode = 401
    this.timestamp = Date.now()

    Error.captureStackTrace(this, this.constructor)
  }
}
