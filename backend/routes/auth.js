//===here we have the signup code====


const express = require("express");
const bcrypt = require("bcryptjs");
const users = require("../data/users");

const router = express.Router();

// SIGNUP: naya account banana
router.post("/signup", async (req, res) => {
  // 1. Form se data lo
  const { name, email, password } = req.body || {};

  // 2. Check karo
  if (!name || !email || !password) {
    return res.status(400).json({ message: "Sab fields bharein." });
  }
  if (users.find((u) => u.email === email)) {
    return res.status(409).json({ message: "Ye email pehle se registered hai." });
  }

  // 3. Password chhupa kar save karo
  const passwordHash = await bcrypt.hash(password, 10);
  users.push({ name, email, passwordHash });

  // 4. Jawab do
  res.status(201).json({ name });
});

module.exports = router;


//take data->check->save->result