import mongoose, { Schema } from 'mongoose'

const userSchema = new Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      default: "example@gmail.com"
    },
    fullName: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: true,
      minLength: 8
    },
    profilePic: {
      type: String,
      default: ""
    }
  }
  ,
  {
    timestamps: true
  }
)

export const User = mongoose.model('User', userSchema)