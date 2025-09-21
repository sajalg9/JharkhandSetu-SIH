import User from '../models/user.model.js';
import bcrypt from 'bcryptjs';
import { errorHandler } from '../utils/error.js';
import jwt from 'jsonwebtoken';

export const signup = async (req, res, next) => {
    const { username, email, password } = req.body;
    const hashedPassword = bcrypt.hashSync(password, 10); // hash the password so that if it is compromised, it is not in plain text

    const newUser = new User({
        username,
        email,
        password: hashedPassword 
    });
    try {
        await newUser.save();
        res.status(201).json({
            message: "User created successfully"
        });
    }
    catch (error) {
        next(error);
    }
}

export const signin = async (req, res, next) => {
    const { email, password } = req.body;
    try {
        const validUser = await User.findOne({
            email
        })
        if(!validUser) {
            return next(errorHandler(404, "User not found!"));
        }

        const validPassword = bcrypt.compareSync(password, validUser.password);
        if(!validPassword) {
            return next(errorHandler(401, "Invalid credentials!"));
        }
        
        // Check if JWT_SECRET exists
        const jwtSecret = process.env.JWT_SECRET || 'fallback_jwt_secret_for_development';
        if (!process.env.JWT_SECRET) {
            console.error('JWT_SECRET is not defined, using fallback');
        }
        
        const token = jwt.sign({ id: validUser._id }, jwtSecret);
        const { password: pass, ...rest } = validUser._doc;
        res.cookie("access_token", token, { httpOnly: true }).status(200).json({
            success: true,
            ...rest
        });
    } catch (error) {
        next(error);
    }
}

export const googleAuth = async (req, res, next) => {
    try {
        console.log('Google auth request received:', req.body);
        const { email, name, photo, uid } = req.body;
        
        if (!email) {
            console.log('Error: Email is required');
            return next(errorHandler(400, "Email is required"));
        }

        console.log('Looking for existing user with email:', email);
        // Check if user exists
        const existingUser = await User.findOne({ email: email });
        
        if (existingUser) {
            console.log('Existing user found:', existingUser.email);
            // Update user's image if provided
            if (photo) {
                existingUser.image = photo;
                await existingUser.save();
            }
            
            // Check if JWT_SECRET exists and log its value
            const jwtSecret = process.env.JWT_SECRET || 'fallback_jwt_secret_for_development';
            console.log('JWT_SECRET exists:', !!process.env.JWT_SECRET);
            console.log('Using JWT secret length:', jwtSecret.length);
            
            const token = jwt.sign({ id: existingUser._id }, jwtSecret);
            if (!token) {
                console.error('Failed to generate JWT token');
                return next(errorHandler(500, "Failed to generate authentication token"));
            }
            const { password, ...rest } = existingUser._doc;
            console.log('Sending response for existing user');
            res.cookie("access_token", token, { httpOnly: true }).status(200).json({
                success: true,
                ...rest
            });
        } else {
            console.log('Creating new user for email:', email);
            // Create new user
            const generatedPassword = Math.random().toString(36).slice(-8);
            const hashedPassword = bcrypt.hashSync(generatedPassword, 10);
            
            // Generate username from name or email
            let username;
            if (name) {
                username = name.split(" ").join("").toLowerCase() + Math.random().toString(36).slice(-3);
            } else {
                username = email.split("@")[0] + Math.random().toString(36).slice(-3);
            }
            
            console.log('Generated username:', username);
            
            const newUser = new User({
                username: username,
                email: email,
                password: hashedPassword,
                image: photo || "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png"
            });

            console.log('Saving new user...');
            await newUser.save();
            
            // Check if JWT_SECRET exists for new user
            const jwtSecret = process.env.JWT_SECRET || 'fallback_jwt_secret_for_development';
            console.log('JWT_SECRET exists for new user:', !!process.env.JWT_SECRET);
            console.log('Using JWT secret length for new user:', jwtSecret.length);
            
            const token = jwt.sign({ id: newUser._id }, jwtSecret);
            if (!token) {
                console.error('Failed to generate JWT token for new user');
                return next(errorHandler(500, "Failed to generate authentication token"));
            }
            const { password, ...rest } = newUser._doc;
            console.log('Sending response for new user');
            res.cookie("access_token", token, { httpOnly: true }).status(200).json({
                success: true,
                ...rest
            });
        }
    } catch (error) {   
        console.error('Google auth error:', error);
        next(error);
    }
};

export const signOut = async (req, res, next) => {
    try {
        res.clearCookie("access_token");
        res.status(200).json({
            message: "User signed out successfully"
        });
    } catch(error) {
        next(error);
    }
};