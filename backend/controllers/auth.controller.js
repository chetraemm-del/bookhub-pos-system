
const User = require("../models/user.model");
const bcryptjs = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Cookie configuration for Local and Production
const getCookieOptions = () => {
  const isProduction = process.env.NODE_ENV === "production";

  return {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
    maxAge:
      Number(process.env.COOKIE_EXPIRE || 1) *
      24 *
      60 *
      60 *
      1000,
  };
};

// SIGN UP
exports.signup = async (req, res, next) => {
  try {
    if (!req.body.password) {
      return res.status(400).json({
        success: false,
        error: "Password is required",
      });
    }

    if (
      req.user?.role !== "super" &&
      req.body.role === "admin"
    ) {
      return res.status(403).json({
        success: false,
        error: "Only super users can create admin account!",
      });
    }

    const hashedPassword = await bcryptjs.hash(
      req.body.password,
      10
    );

    const newUser = await User.create({
      ...req.body,
      password: hashedPassword,
    });

    const userResponse = newUser.toObject();
    delete userResponse.password;

    return res.status(201).json({
      success: true,
      data: userResponse,
    });
  } catch (error) {
    next(error);
  }
};

// SIGN IN
exports.signin = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        error: "Email and password are required",
      });
    }

    const user = await User.findOne({ email }).select(
      "+password"
    );

    if (!user) {
      return res.status(401).json({
        success: false,
        error: "Unauthorized",
      });
    }

    const isMatch = await bcryptjs.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        error: "Password does not match!",
      });
    }

    const token = jwt.sign(
      { userId: user.id },
      process.env.JWT_SECRET,
      {
        expiresIn: process.env.JWT_LIFETIME,
      }
    );

    res.cookie("token", token, getCookieOptions());

    return res.status(200).json({
      success: true,
      result: {
        username: user.username,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    next(error);
  }
};

// SIGN OUT
exports.signout = async (req, res, next) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: "Unauthorized",
      });
    }

    res.clearCookie("token", getCookieOptions());

    return res.status(200).json({
      success: true,
      result: "Signout successfully!",
    });
  } catch (error) {
    next(error);
  }
};

// GET CURRENT USER
exports.me = async (req, res, next) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: "Unauthorized",
      });
    }

    return res.status(200).json({
      success: true,
      result: req.user,
    });
  } catch (error) {
    next(error);
  }
};
