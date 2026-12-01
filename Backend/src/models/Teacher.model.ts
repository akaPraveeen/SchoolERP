import mongoose,{Types,Schema} from "mongoose";
import { timeStamp } from "node:console";

export interface ITeacher extends Document{
    _id:Types.ObjectId;
    userId:Types.ObjectId;
    name:String;
    email:String;
    phone:Number;
    subjectId:Types.ObjectId;
    classId:Types.ObjectId;
};

const teacherSchema = new Schema<ITeacher>(
    {
    _id:{
        type:Schema.Types.ObjectId,
        required:true
    },
    userId:{
        type:Schema.Types.ObjectId,
        required:true
    },
    name:{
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
    phone:{
            type:Number,
            require:true,
            unique:true,
            trim:true
    },
    subjectId:{
        type:Schema.Types.ObjectId,
        required:true
    },
    classId:{
        type:Schema.Types.ObjectId,
        required:true
    }
    }
)

const teacher = mongoose.model<ITeacher>("Teacher",teacherSchema);
export default teacher;