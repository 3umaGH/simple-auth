import { IUsersRepository, Session, User } from '../types'

export class UsersRepository implements IUsersRepository {
  private users: Map<number, User> = new Map()
  private sessions: Map<string, Session> = new Map()

  public async getUserByEmail(email: string) {
    for (const user of this.users.values()) {
      if (user.email === email) {
        return user
      }
    }
    return null
  }

  public async saveUser(email: string, hash: string, salt: string) {
    // Unique email constraint should be enforced at a real DB level
    const id = this.users.size + 1 // Simple auto-increment logic, in real DB this would be handled automatically
    this.users.set(id, { id, email, hash, salt })
    return id
  }

  public async updateUser(user: User) {
    if (!this.users.has(user.id)) {
      throw new Error('User not found')
    }
    this.users.set(user.id, user)
  }

  public async getSessionByToken(token: string) {
    return this.sessions.get(token) || null
  }

  public async saveSession(session: Session): Promise<Session> {
    this.sessions.set(session.token, session)
    return session
  }

  public async deleteSession(token: string) {
    this.sessions.delete(token)
  }

  public async deleteUserSessions(userId: number) {
    for (const [token, session] of this.sessions) {
      if (session.userId === userId) {
        this.sessions.delete(token)
      }
    }
  }
}
