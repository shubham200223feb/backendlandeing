import Admins from "../models/Admin.js";
import bcrypt from "bcrypt";

export const Login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const data = await Admins.findOne({ email });

    if (!data) {
      return res.status(401).json({
        success: false,
        message: "User not found"
      });
    }

    const compare = await bcrypt.compare(password, data.password);

    if (!compare) {
      return res.status(401).json({
        success: false,
        message: "Password not match"
      });
    }

    return res.status(200).json({
      success: true,
      message: "User login successfully"
    });

  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Server error",
      error: err.message
    });
  }
};


export const signup = async (req, res) => {

  const { name, email, password } = req.body;

  try {

    const data = await Admins.findOne({ email });

    if (data) {
      return res.status(401).json({
        success: false,
        message: "User already exists with this email"
      });
    }

    const hashpassword = await bcrypt.hash(password, 10);

    await Admins.create({
      name,
      email,
      password: hashpassword
    });

    return res.status(201).json({
      success: true,
      message: "User created successfully"
    });

  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Server error while signup",
      error: err.message
    });
  }
};