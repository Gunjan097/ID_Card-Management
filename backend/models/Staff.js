import mongoose from "mongoose";

const staffSchema = new mongoose.Schema({
  name: { type: String, required: true },
  post: { type: String, required: true },
  phone1: { type: String },
  phone2: { type: String },
  email: { type: String },
  parentsName: { type: String },
  dob: { type: Date },
  joiningDate: { type: Date },
  imageUrl: { type: String },
  imagePublicId: { type: String },
  imageHash: { type: String},
  school: { type: mongoose.Schema.Types.ObjectId, ref: "School", required: true },
}, { timestamps: true });

export default mongoose.model("Staff", staffSchema);
