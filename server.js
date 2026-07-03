const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();
app.use(express.json());
app.use(cors());
mongoose.connect("mongodb://127.0.0.1:27017/abimart")
27
.then(() => console.log("MongoDB Connected"));
const UserSchema = new mongoose.Schema({
email: String,
password: String
});
const User = mongoose.model("User", UserSchema);
app.post("/login", async (req, res) => {
const { email, password } = req.body;
const user = await User.findOne({ email, password });
if(user){
res.json({ message: "Login Successful" });
} else {
res.json({ message: "Invalid User" });
}
});
app.listen(3000, () => {
console.log("Server Running");
});