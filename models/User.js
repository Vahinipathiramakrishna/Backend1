import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
    unique: true
  },
  name: { type: String },
  email: { type: String, unique: true },
  password: { type: String, required: true },

  role: {
    type: String,
    enum: ["admin", "user"],
    default: "user"
  }
});
const userModel = mongoose.model("User", userSchema);
export default userModel;
//module.exports = mongoose.model("User", userSchema);