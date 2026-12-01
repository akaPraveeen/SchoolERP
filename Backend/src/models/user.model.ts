import mongoose,{Schema,Document} from "mongoose";
import { timeStamp } from "node:console";

export enum UserRole {
    ADMIN ="ADMIN",
    TEACHER ="TEACHER",
    STUDENT ="STUDENT",
}

export interface IUser extends Document{
    username : string;
    email:string;
    password: string;
    role:UserRole;
}

const userSchema = new Schema<IUser>(
    {
        username:{
            type:String,
            required:true,
            trim:true
        },
        email:{
            type:String,
            require:true,
            unique:true,
            lowercase:true,
            trim:true
        },
        password:{
            type:String,
            require:true,
            select:false
        },
        role:{
            type:String,
            enum:Object.values(UserRole),
            default:UserRole.STUDENT
        }
    },
    {
        timestamps:true
    }
);

const User = mongoose.model<IUser>("User",userSchema);

export default User;