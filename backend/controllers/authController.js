import bcrypt from "bcryptjs";
import User from "../models/User.js";
import generateUniqueConnectCode from "../utils/generateUniqueConnectCode.js";
import jwt from "jsonwebtoken"; 

class AuthController {
    static async register(req, res) {
        try {
            const { fullName, username, email, password } = req.body;

            if (!fullName || !username || !email || !password) {
                return res.status(400).json({ message: "All fields are required" });
            }

            if (password.length < 6) {
                return res.status(400).json({ message: "Password must be at least 6 characters long" });
            }

            const existingUser = await User.findOne({ $or: [{ email }, { username }] });
            if (existingUser) {
                return res.status(400).json({ message: "User already exists" });
            }

            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);

            const user = await User.create({
                fullName,
                username,
                email,
                password: hashedPassword,
                connectCode: await generateUniqueConnectCode(),
            });

            const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1h" });
            res.cookie("jwt", token, {
                httpOnly: true,
                sameSite: "strict",
                secure: process.env.NODE_ENV === "production",
                maxAge: 60 * 60 * 1000
            });

            return res.status(200).json({
                user: {
                    id: user._id,
                    fullName: user.fullName,
                    username: user.username,
                    email: user.email,
                    connectCode: user.connectCode
                }
            });
        } catch (error) {
            console.log(error);
            return res.status(500).json({ success: false, message: error.message });
        }
    }

    static async login(req, res) {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Invalid email or password" });
        }

        try {
            const user = await User.findOne({ email });
            if (!user) {
                return res.status(401).json({ message: "User not found" });
            }
            const isPasswordValid = await bcrypt.compare(password, user.password);
            if (!isPasswordValid) {
                return res.status(401).json({ message: "Invalid password" });
            }

            const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1h" });
            res.cookie("jwt", token, {
                httpOnly: true,
                sameSite: "strict",
                secure: process.env.NODE_ENV === "production",
                maxAge: 60 * 60 * 1000
            });

            return res.status(200).json({
                user: {
                    id: user._id,
                    fullName: user.fullName,
                    username: user.username,
                    email: user.email,
                    connectCode: user.connectCode
                }
            });
        } catch (error) {
            console.log("Login error: ", error);
            return res.status(500).json({ message: error.message });
        }
    }

    static async me(req, res) {
        try {
            const user = await User.findById(req.user.id);
            if (!user) {
                return res.status(404).json({ message: "User not found" });
            }
            return res.status(200).json({
                user: {
                    id: user._id,
                    fullName: user.fullName,
                    username: user.username,
                    email: user.email,
                    connectCode: user.connectCode
                }
            });
        } catch (error) {
            console.log("Me error: ", error);
            return res.status(500).json({ message: error.message });
        }
    }

    static async logout(req, res) {
        try {
            res.clearCookie("jwt");
            return res.status(200).json({ message: "User logged out successfully" });
        } catch (error) {
            console.log("Logout error: ", error);
            return res.status(500).json({ message: error.message });
        }
    }
}

export default AuthController;