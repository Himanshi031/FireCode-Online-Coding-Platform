import mongoose from 'mongoose';
const schema=new mongoose.Schema({userId:{type:mongoose.Schema.Types.ObjectId,ref:'User'},problemId:Number,language:String,code:String,status:String,output:String},{timestamps:true});
export default mongoose.model('Submission',schema);
