export type Session = {
  userId: number
  token: string
  expiresAt: Date
}

export type User = { id: number; email: string; hash: string; salt: string }

export interface IUsersRepository {
  getUserByEmail(email: string): Promise<User | null>
  saveUser(email: string, hash: string, salt: string): Promise<number>
  updateUser(user: User): Promise<void>
  getSessionByToken(token: string): Promise<Session | null>
  saveSession(session: Session): Promise<Session>
  deleteSession(token: string): Promise<void>
  deleteUserSessions(userId: number): Promise<void>
}
