import mongoose,{Schema} from "mongoose";
import bcrypt from "bcrypt"

export interface UserDocument extends mongoose.Document {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    isPasswordCorrect(enteredPassword: any): Promise<boolean>;
}

const userSchema = new Schema({
    firstName:{
        type:String,
        required:true
    },
    lastName:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    }

})
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) {
    return next();
  }

  // Hash the password with a salt of 10
  this.password = await bcrypt.hash(this.password, 10);
  next();
});
userSchema.methods.isPasswordCorrect = async function (enteredPassword:any) {
  return await bcrypt.compare(enteredPassword, this.password);
};

export const User = mongoose.model<UserDocument>('User', userSchema);