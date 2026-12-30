"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isAuthenticated = isAuthenticated;
exports.authorize = authorize;
function isAuthenticated(req, res, next) {
    if (req.session && req.session.user) {
        return next();
    }
    return res.status(401).json({
        message: "Please Login to continue!"
    });
}
function authorize(requiredRole) {
    return (req, res, next) => {
        const user = req.session?.user;
        if (!user) {
            return res.status(401).json({
                message: "Please Login to continue!"
            });
        }
        if (user.role != requiredRole) {
            return res.status(403).json({
                message: "Access Denied. Insufficient Permission."
            });
        }
        next(); // if user has all permission then allow.
    };
}
