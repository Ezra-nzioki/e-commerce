import express from 'express'


const router = express.Router()

// Import controllers
import { createProduct, getProducts,updateProduct,deleteProduct } from '../controllers/products.controller.js'

// Define routes
router.post("/products",createProduct)
router.get("/products",getProducts)
router.put("/products/:id",updateProduct)
router.delete("/products/:id",deleteProduct)


export default router