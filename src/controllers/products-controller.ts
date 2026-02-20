import { Request, Response } from "express"

class ProductsController {
  async index(req: Request, res: Response) {
    return res.json()
  }

  async create(req: Request, res: Response) {
    return res.status(201).json({message: req.user?.role})
  }
}

export { ProductsController }
