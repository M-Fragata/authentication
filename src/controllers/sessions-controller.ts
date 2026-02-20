import { Request, Response } from "express"
import { AppError } from "@/utils/AppError"
import { authConfig } from "../configs/auth"
import { sign } from "jsonwebtoken"

class SessionsController {
  async create(req: Request, res: Response) {

    const { username, password } = req.body

    const fakeUser = {
      id: 1,
      username: "Matheus",
      password: "123456",
      role: "admin"
    }

    if (username !== fakeUser.username || password !== fakeUser.password) {
      throw new AppError("Usuário e/ou senha incorreto(s)", 401)
    }

    const {secret, expiresIn} = authConfig.jwt

    const token = sign({role: fakeUser.role}, secret, {
      expiresIn,
      subject: String(fakeUser.id)
    })

    return res.status(201).json({ token })
  }
}

export { SessionsController }
