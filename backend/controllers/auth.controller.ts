import type { Request, Response } from "express";
import User from "../modals/User.ts";
import bcrypt from "bcryptjs";
import { generateToken } from "../utils/token.ts";

export const registerUser = async (req: Request, res: Response): Promise<void> => {
    const { email, password, name, avatar } = req.body;
    try {
        let user = await User.findOne({ email });
        if (user) {
            res.status(400).json({ success: false, msg: 'User already exists' });
            return;
        }
        user = new User({
            email,
            password,
            name,
            avatar: avatar || ""
        });
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(password, salt);
        await user.save();
        const token = generateToken(user);
        // res.json({
        //     success: true,
        //     token
        // })
         res.status(201).json({ success: true, token, msg: 'User registered successfully' });
    } catch (error) {
        console.log('error: ', error);
        res.status(500).json({ success: false, msg: 'Server error' })
    }
};

export const loginUser = async (req: Request, res: Response): Promise<void> => {
    const { email, password } = req.body;
    try {
        let user = await User.findOne({ email });
        if (!user) {
            res.status(400).json({ success: false, msg: 'Invalid credentials' });
            return;
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            res.status(400).json({ success: false, msg: 'Invalid credentials' });
            return;
        }

        const token = generateToken(user);
        // res.json({
        //     success: true,
        //     token
        // })
        res.status(201).json({ success: true, token, msg: 'User registered successfully' });
    } catch (error) {
        console.log('error: ', error);
        res.status(500).json({ success: false, msg: 'Server error' })
    }
};