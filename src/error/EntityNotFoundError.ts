export class EntityNotFoundError extends Error {
  statusCode: number
  timestamp: number

  constructor(message: string) {
    super(message)
    this.name = 'EntityNotFoundError'
    this.statusCode = 404
    this.timestamp = Date.now()

    Error.captureStackTrace(this, this.constructor)
  }
}
