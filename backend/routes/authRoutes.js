const express = require ("express");
const bcrypt = require ("bcryptjs");
const jwt = require ("jsonwebtoken");
const upload = require ("../middleware/upload");
const User = require ("../models/User");
const router = express.Router();
router.post("/signup", upload.single("profilePic"), async (req, res) => {
  const { username, email, password } = req.body;

  // 🔒 backend validation
  if (!username || !email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }

  if (!req.file) {
    return res.status(400).json({ message: "Profile image required" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = new User({
    username,
    email,
    password: hashedPassword,
    profilePic: req.file.path
  });

  await user.save();
  res.json({ message: "Signup success" });
});


router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) {
    return res.status(400).json({ message: "User not found" });
  }
  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    return res.status(400).json({ message: "Wrong password" });
  }
  const token = jwt.sign({ id: user._id }, "secretKey");
  res.json({ token, user });
});


module.exports = router;