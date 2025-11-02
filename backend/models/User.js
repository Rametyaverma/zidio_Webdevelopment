import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true }, // ✅ matches Register.jsx form
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true }, // hashed with bcrypt
    role: { type: String, enum: ["user", "admin"], default: "user" }, // ✅ matches Register.jsx dropdown
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
