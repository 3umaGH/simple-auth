export class ValidationError extends Error {
  statusCode: number
  timestamp: number

  constructor(message: string) {
    super(message)
    this.name = 'ValidationError'
    this.statusCode = 400
    this.timestamp = Date.now()

    Error.captureStackTrace(this, this.constructor)
  }
}
