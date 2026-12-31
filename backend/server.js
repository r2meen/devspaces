const express = require("express");
const path = require("path");
const authRoutes = require("./routes/auth");

const app = express();

app.use(express.json());                                        // form ka data parho
app.use(express.static(path.join(__dirname, "../frontend")));   // website dikhao
app.use("/api", authRoutes);                                    // signup wali file jodo

app.listen(3000, () => {
  console.log("Server chal raha hai: http://localhost:3000");
});