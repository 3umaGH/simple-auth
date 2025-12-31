import dotenv from 'dotenv'
import express, { Request, Response } from 'express'
import cookieParser from 'cookie-parser'
import authRoutes from './routes/v1/auth.routes'
import { AuthService } from './service/auth.service'
import { UsersRepository } from './repository/users.repository'
import { errorHandler } from './middleware/errorHandler'
import { asyncHandler } from './util'
import { authenticatedRoute } from './middleware/authenticatedRoute'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000

app.use(express.json())
app.use(cookieParser())
app.use('/v1/auth', asyncHandler(authRoutes))

app.get(
  '/test-route',
  authenticatedRoute,
  asyncHandler(async (req: Request, res: Response) => {
    res.status(200).json({ message: 'Authenticated route access granted' })
  })
)

app.use(errorHandler)

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`)
})

export const authService = new AuthService(new UsersRepository(), 30)
;(async () => {
  console.log(await authService.registerUser('test@example.com', 'password123'))
})()
