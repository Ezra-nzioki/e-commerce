import mongoose from 'mongoose'

async function connectDB() {
    await mongoose.connect(process.env.MONGO_URL)
    console.log('MongoDB connected')
}

export default connectDB            