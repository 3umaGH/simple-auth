export type Session = {
  userId: number
  token: string
  expiresAt: Date
}

export type User = { id: number; email: string; hash: string; salt: string }
