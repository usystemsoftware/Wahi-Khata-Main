import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  fullName: String,
  email: { type: String, unique: true },
  password: String,
  role: { type: String, enum: ["owner", "sub-user"], default: "owner" },
  shopCode: String
});

export default mongoose.models.User || mongoose.model("User", userSchema);
