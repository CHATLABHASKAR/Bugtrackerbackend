// const User = require("../modules/user.model");
// const bcrypt = require("bcryptjs");
// const jwt = require("jsonwebtoken");

// exports.login = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     const user = await User.findOne({ email });
//     if (!user) {
//       return res.status(401).json({ message: "Invalid credentials" });
//     }
//     const isMatch = await bcrypt.compare(password, user.password);
//     console.log(password);
//     console.log(user.password);
//     if (!isMatch) {
//       return res.status(401).json({ message: "Invalid credentials" });
//     }

//     const token = jwt.sign(
//       {
//         id: user._id,
//         role: user.role,
//         email: user.email
//       },
//       process.env.JWT_SECRET,
//       { expiresIn: "1d" }
//     );

//     res.json({
//       message: "Login successful",
//       token,
//       user: {
//         id: user._id,
//         name: user.name,
//         role: user.role,
//         email: user.email
//       }
//     });
//   } catch (error) {
//     res.status(500).json({ message: "Server error" });
//   }
// };



const User = require("../modules/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.login = async (req, res) => {
  try {
    console.log("🔹 Login API HIT");

    const { email, password } = req.body;

    console.log("📥 Request Body:", {
      email,
      passwordProvided: !!password,
    });

    // Step 1: Find User
    const user = await User.findOne({ email });
    console.log("👤 User Found:", user ? "YES" : "NO");

    if (!user) {
      console.log("❌ No user with email:", email);
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // Step 2: Password Comparison
    console.log("🔐 Comparing Passwords...");
    console.log("➡️ Plain Password:", password);
    console.log("➡️ Hashed Password:", user.password);

    const isMatch = await bcrypt.compare(password, user.password);
    console.log("✅ Password Match:", isMatch);

    if (!isMatch) {
      console.log("❌ Password mismatch for user:", email);
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // Step 3: JWT Secret Check
    console.log(
      "🔑 JWT Secret Exists:",
      process.env.JWT_SECRET ? "YES" : "NO"
    );

    // Step 4: Generate Token
    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
        email: user.email,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    console.log("🎟️ JWT Token Generated Successfully");

    // Step 5: Response
    res.json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        role: user.role,
        email: user.email,
      },
    });

  } catch (error) {
    console.error("🔥 Login Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
