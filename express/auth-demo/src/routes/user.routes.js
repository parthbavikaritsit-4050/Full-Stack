"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
const users = [
    { id: 1, username: 'admin', password: "admin123", role: "admin" },
    { id: 2, username: 'sonam', password: "sonam123", role: "user" }
];
router.post('/login', (req, res) => {
    const { username, password } = req.body;
    const user = users.find(u => u.username === username
        && u.password === password);
    if (!user) {
        return res.status(401).json({
            message: 'Invalid username and password'
        });
    }
    // if session not created
    req.session.regenerate((err) => {
        if (err) {
            return res.status(500).json({
                message: "session creation failed"
            });
        }
        req.session.user = {
            id: user.id,
            username: user.username,
            role: user.role
        };
    });
    return req.session.save((err) => {
        if (err) {
            return res.status(500).json({
                message: "session save failed"
            });
        }
        return res.json({
            message: 'Login Successful',
            user: req.session.user
        });
    });
});
router.get('/public', (req, res) => {
    res.json({
        message: 'Anyone can Access this API'
    });
});
router.get('/profile', auth_1.isAuthenticated, (req, res) => {
    res.json({
        message: 'Welcome to your Profile!',
        user: req.session.user
    });
});
router.get('/admin', auth_1.isAuthenticated, (0, auth_1.authorize)('admin'), (req, res) => {
    res.json({
        message: 'Welcome Admin! You have full Access!'
    });
});
router.get('/user', auth_1.isAuthenticated, (0, auth_1.authorize)('user'), (req, res) => {
    res.json({
        message: 'Welcome User!'
    });
});
router.get('/logout', auth_1.isAuthenticated, (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).json({
                message: "Logout failed"
            });
        }
    });
    res.clearCookie('connect.sid');
    res.json({
        message: 'Logout Successful!'
    });
});
exports.default = router;
