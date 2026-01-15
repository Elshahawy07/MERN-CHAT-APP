const express = require("express");
const {
  registerUser,
  authUser,
  allUsers,
  deleteUser,
} = require("../controllers/userControllers");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.route("/").get(protect, allUsers);
router.route("/").post(registerUser);
router.post("/login", authUser);
router.delete("/:id", deleteUser);

module.exports = router;
