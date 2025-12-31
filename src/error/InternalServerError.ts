export class InternalServerError extends Error {
  statusCode: number
  timestamp: number

  constructor(message: string) {
    super(message)
    this.name = 'InternalServerError'
    this.statusCode = 500
    this.timestamp = Date.now()

    Error.captureStackTrace(this, this.constructor)
  }
}
