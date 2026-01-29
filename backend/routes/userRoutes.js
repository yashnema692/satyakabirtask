const express = require("express");
const upload = require("../middleware/upload");
const User = require("../models/User");

        const router = express.Router();

router.put(
  "/profile/:id",
  upload.single("profilePic"),
  async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
      }
      const user = await User.findByIdAndUpdate(
                   req.params.id,
        { profilePic: req.file.path },
               { new: true }
      );
      res.json(user);
    } catch (error) {
          res.status(500).json({ message: "Server error" });
    }
  }
);

module.exports = router;
