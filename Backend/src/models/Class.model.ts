import mongoose,{Types,Schema} from "mongoose";

export interface IClasses extends Document{
    _id:Types.ObjectId;
    name:String;
    section:String;
    classTeacherId:Types.ObjectId;
    totalStudents:Number;
}

const classesSchema = new Schema<IClasses>(
    {
        _id:{
            type:Schema.Types.ObjectId,
            required:true,
        },
        name:{
            type:String,
            required:true,
            trim:true
        },
        section:{
            type:String,
            required:true,
            trim:true
        },
        classTeacherId:{
            type:Schema.Types.ObjectId,
            required:true,
        },
        totalStudents:{
            type:Number,
            required:true
        }
    }
);

const classes = mongoose.model<IClasses>("Classes",classesSchema);
export default classes;