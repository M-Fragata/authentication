import { Router } from "express"
import { ProductsController } from "@/controllers/products-controller"
import { authMiddleware } from "../middlewares/Auth-Middleware"
import { verifyUserAuthorization } from "../middlewares/verifyUserAuthorization"

const productsRoutes = Router()
const productsController = new ProductsController()

productsRoutes.get("/", productsController.index)
productsRoutes.post("/", authMiddleware, verifyUserAuthorization(["sale","admin"]),productsController.create)

export { productsRoutes }
