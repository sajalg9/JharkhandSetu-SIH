import User from '../models/user.model.js';
import bcrypt from 'bcryptjs';
import { errorHandler } from '../utils/error.js';
import jwt from 'jsonwebtoken';

export const signup = async (req, res, next) => {
    const { username, email, password, role = 'tourist' } = req.body;
    
    // Validate role
    if (!['tourist', 'guide', 'admin'].includes(role)) {
        return next(errorHandler(400, 'Invalid user role'));
    }
    
    const hashedPassword = bcrypt.hashSync(password, 10);

    const newUser = new User({
        username,
        email,
        password: hashedPassword,
        role: role.toLowerCase()
    });
    
    try {
        await newUser.save();
        
        // Check if JWT_SECRET exists
        const jwtSecret = process.env.JWT_SECRET || 'fallback_jwt_secret_for_development';
        if (!process.env.JWT_SECRET) {
            console.error('JWT_SECRET is not defined, using fallback');
        }
        
        const token = jwt.sign({ 
            id: newUser._id, 
            role: newUser.role 
        }, jwtSecret);
        
        const { password: pass, ...rest } = newUser._doc;
        res.cookie("access_token", token, { httpOnly: true }).status(201).json({
            success: true,
            message: "User created successfully",
            token, // Add token to response for API testing
            ...rest
        });
    }
    catch (error) {
        next(error);
    }
}

export const signin = async (req, res, next) => {
    const { email, password } = req.body;
    try {
        const validUser = await User.findOne({ email });
        if(!validUser) {
            return next(errorHandler(404, "User not found!"));
        }

        // Check if user account is active
        if (validUser.status !== 'active') {
            return next(errorHandler(403, 'Account is suspended or inactive'));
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
        
        const token = jwt.sign({ 
            id: validUser._id, 
            role: validUser.role 
        }, jwtSecret);
        
        const { password: pass, ...rest } = validUser._doc;
        res.cookie("access_token", token, { httpOnly: true }).status(200).json({
            success: true,
            token, // Add token to response for API testing
            ...rest
        });
    } catch (error) {
        next(error);
    }
}

export const googleAuth = async (req, res, next) => {
    try {
        console.log('Google auth request received:', req.body);
        const { email, name, photo, uid, role = 'tourist' } = req.body;
        
        if (!email) {
            console.log('Error: Email is required');
            return next(errorHandler(400, "Email is required"));
        }

        // Validate role
        if (!['tourist', 'guide', 'admin'].includes(role)) {
            return next(errorHandler(400, 'Invalid user role'));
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
            
            const token = jwt.sign({ 
                id: existingUser._id, 
                role: existingUser.role 
            }, jwtSecret);
            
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
                image: photo || "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png",
                role: role.toLowerCase(),
                profile: {
                    firstName: name ? name.split(' ')[0] : '',
                    lastName: name ? name.split(' ').slice(1).join(' ') : ''
                }
            });

            console.log('Saving new user...');
            await newUser.save();
            
            // Check if JWT_SECRET exists for new user
            const jwtSecret = process.env.JWT_SECRET || 'fallback_jwt_secret_for_development';
            console.log('JWT_SECRET exists for new user:', !!process.env.JWT_SECRET);
            console.log('Using JWT secret length for new user:', jwtSecret.length);
            
            const token = jwt.sign({ 
                id: newUser._id, 
                role: newUser.role 
            }, jwtSecret);
            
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