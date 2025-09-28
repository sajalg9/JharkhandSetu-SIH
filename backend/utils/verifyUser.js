import { errorHandler } from "./error.js";
import jwt from "jsonwebtoken";

export const verifyToken = (req, res, next) => {
    let token = null;
    
    // Try to get token from cookies first (for web frontend)
    if (req.cookies && req.cookies.access_token) {
        token = req.cookies.access_token;
    }
    
    // If no token in cookies, try Authorization header (for API testing)
    if (!token) {
        const authHeader = req.headers.authorization;
        if (authHeader && authHeader.startsWith('Bearer ')) {
            token = authHeader.substring(7); // Remove 'Bearer ' prefix
        }
    }

    if (!token) {
        return next(errorHandler(401, "You are not authenticated!"));
    }

    // Verify the token
    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if (err) {
            console.error('Token verification error:', err.message);
            return next(errorHandler(403, "Token is not valid!"));
        }
        req.user = user;
        next();
    });
}