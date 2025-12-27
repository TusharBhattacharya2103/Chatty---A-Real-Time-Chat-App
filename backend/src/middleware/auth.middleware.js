import jwt from "jsonwebtoken";
import User from "../models/user.model.js";


export const protectRoute = async (req, res, next) => {
    try{
        // support token coming from cookie (jwt) or Authorization header (Bearer)
        const tokenFromCookie = req.cookies && req.cookies.jwt;
        const authHeader = req.headers && req.headers.authorization;
        let token = tokenFromCookie;
        if (!token && authHeader && authHeader.startsWith("Bearer ")) {
            token = authHeader.split(" ")[1];
        }

        if(!token){
            return res.status(401).json({
                success:false,message:"Not authorized, no token"});
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        if(!decoded){
            return res.status(401).json({
                success:false,message:"Not authorized, Invalid token"});
        }

        // token payload may use `id` (generateToken) or `userId` depending on implementation
        const userId = decoded.id || decoded.userId;
        const user = await User.findById(userId).select("-password");

        if(!user){
            return res.status(404).json({
                success:false,message:"User not found",
            });
        }

        req.user = user;
        next();
    }
    catch(error){
        console.log(error);
        return res.status(500).json({
            success:false,message:"Internal Server Error"});
    }
};