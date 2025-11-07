import mongoose from 'mongoose'

export const connectDb = async () => {
  try {
    const connect = await mongoose.connect(process.env.MONGO_DB_URI)
    console.log('MONGODB connected')
  } catch (error) {
    console.log('Error in connection to MONGODB', error)
  }
}