import productModel from '../models/product.model.js'

//create product to db
export const createProduct = async (req, res) => {
    try {
        const { name, description, price, image, category, stock } = req.body
        const product = new productModel({
            name,
            description,
            price,
            image,
            category,
            stock
        })
        await product.save()
        res.status(201).json({product,message: 'Product created successfully' })
    } catch (error) {
        console.error(error)
        res.status(500).json({ error,message: 'Server error' })
    }
}

//client get all products from db
export const getProducts = async (req, res) => {
    try {
        const products = await productModel.find()
        res.status(200).json(products)
    } catch (error) {
        console.error(error)
        res.status(500).json({ error,message: 'Server error' })
    }
}

//admin edit products in db
export const updateProduct = async (req, res) => {
    try {
        
        const { id } = req.params
        const { name, description, price, image, category, stock } = req.body
        const product = await productModel.findByIdAndUpdate(id, {
            name,
            description,
            price,
            image,
            category,
            stock
        }, { new: true })
        res.status(200).json({product,message: 'Product updated successfully' })

    } catch (error) {
        console.error(error)
        res.status(500).json({ error,message: 'Server error' })
    }
}

//admin delete products in db
export const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params
        await productModel.findByIdAndDelete(id)
        res.status(200).json({message: 'Product deleted successfully' })
    } catch (error) {
        console.error(error)
        res.status(500).json({ error,message: 'Server error' })
    }
}