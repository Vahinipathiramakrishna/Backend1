const User = require("../models/User");
const jwt = require("jsonwebtoken");

exports.auth0Login = async (req, res) => {
  const { email, name } = req.auth.payload;

  // Find user in DB
  let user = await User.findOne({ email });

  // Create user if not exists
  if (!user) {
    user = await User.create({
      userId: Date.now().toString(),
      name,
      email,
      password: "AUTH0_USER",
      role: "user"
    });
  }

  // Issue YOUR JWT
  const token = jwt.sign(
    {
      id: user._id,
      role: user.role
    },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );

  res.json({ token });
};
