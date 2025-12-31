import mongoose, { Schema, Document } from "mongoose";
// Document for typeSafety

export interface Message extends Document {
  content: string;
  createdAt: Date;
}

const MessageSchema: Schema<Message> = new Schema({
  content: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    required: true,
    default: Date.now,
  },
});

export interface User extends Document {
  username: string;
  email: string;
  password: string;
  verifyCode: string;
  verifyCodeExpiry: Date;
  isVerified: boolean;
  isAcceptingMessages: boolean;
  messages: Message[];
}


const UserSchema: Schema<User> = new Schema({
  username: {
    type: String,
    required: [true, 'Username is required'],
    trim: true,
    unique: true,
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    match: [/.+\@.+\..+/, 'Please use a valid email address'],
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
  },
  verifyCode: {
    type: String,
    required: [true, 'Verify Code is required'],
  },
  verifyCodeExpiry: {
    type: Date,
    required: [true, 'Verify Code Expiry is required'],
  },
  isVerified: {
    type: Boolean,
    default: false,
  },
  isAcceptingMessages: {
    type: Boolean,
    default: true,
  },
  messages: [MessageSchema],
});



const UserModel = (mongoose.models.User as mongoose.Model<User>) 
|| mongoose.model<User>("User",UserSchema)
// This code checks whether the User model is already created in Mongoose and reuses it if it 
// exists; otherwise, it creates a new one. mongoose.models.User looks into Mongoose’s internal model 
// cache, which is especially important in environments like Next.js or with hot reload, where files can 
// run multiple times. If the model already exists, it is reused to avoid the OverwriteModelError. 
// If it doesn’t exist, mongoose.model('User', UserSchema) creates it for the first time. 
// The TypeScript casting as mongoose.Model<User> is only for type safety, telling TypeScript 
// what kind of model it is, and does not affect runtime behavior. Overall, this pattern ensures the 
// model is created only once and keeps the application stable during reloads and repeated API calls.

export default UserModel;