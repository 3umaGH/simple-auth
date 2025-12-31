import crypto from 'crypto'
import { AuthenticationError } from '../error/AuthenticationError'
import { EntityNotFoundError } from '../error/EntityNotFoundError'
import { IUsersRepository, Session } from '../types'

export class AuthService {
  private static hashIterations: number = 100_000
  private static tokenLength: number = 64

  private repository: IUsersRepository
  private sessionDurationSeconds: number

  constructor(userRepository: IUsersRepository, sessionDurationSeconds: number) {
    this.sessionDurationSeconds = sessionDurationSeconds
    this.repository = userRepository
  }

  public createSession(userId: string): Session {
    const token = crypto.randomBytes(64).toString('hex')
    return {
      userId: Number(userId),
      token,
      expiresAt: new Date(Date.now() + this.sessionDurationSeconds * 1000),
    }
  }

  public async isSessionValid(token: string): Promise<boolean> {
    const session = await this.repository.getSessionByToken(token)

    if (!session) {
      return false
    }

    return session.expiresAt > new Date()
  }

  public async login(email: string, password: string): Promise<Session> {
    const user = await this.repository.getUserByEmail(email)
    if (!user) {
      throw new EntityNotFoundError('User not found')
    }

    const isPasswordValid = this.verifyPassword(password, user.hash, user.salt)
    if (!isPasswordValid) {
      throw new AuthenticationError('Invalid password')
    }

    const session = this.createSession(String(user.id))
    await this.repository.saveSession(session)
    return session
  }

  public async logout(token: string): Promise<void> {
    await this.repository.deleteSession(token)
  }

  public async changePassword(email: string, oldPassword: string, newPassword: string): Promise<Session> {
    const user = await this.repository.getUserByEmail(email)

    if (!user) {
      throw new EntityNotFoundError('User not found')
    }

    const isOldPasswordValid = this.verifyPassword(oldPassword, user.hash, user.salt)
    if (!isOldPasswordValid) {
      throw new AuthenticationError('Invalid old password')
    }

    const { password: hash, salt } = this.hashPassword(newPassword)

    user.hash = hash
    user.salt = salt

    await this.repository.updateUser(user)
    await this.repository.deleteUserSessions(user.id)
    const session = this.createSession(String(user.id))
    await this.repository.saveSession(session)

    return session
  }

  public async registerUser(email: string, password: string): Promise<Session> {
    const existing = await this.repository.getUserByEmail(email)

    if (existing) {
      throw new AuthenticationError('User already exists')
    }

    const { password: hash, salt } = this.hashPassword(password)
    const id = await this.repository.saveUser(email, hash, salt)
    const session = this.createSession(String(id))
    await this.repository.saveSession(session)
    return session
  }

  public verifyPassword(password: string, hash: string, salt: string): boolean {
    const hashToVerify = this.hashString(password, salt)
    return hash === hashToVerify
  }

  private hashPassword(password: string): { password: string; salt: string } {
    const salt = crypto.randomBytes(16).toString('hex')
    const hash = this.hashString(password, salt)
    return { password: hash, salt }
  }

  private hashString(data: string, salt: string): string {
    return crypto.pbkdf2Sync(data, salt, AuthService.hashIterations, AuthService.tokenLength, 'sha512').toString('hex')
  }
}
