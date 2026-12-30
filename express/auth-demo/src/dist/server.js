"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const express_session_1 = __importDefault(require("express-session"));
const user_routes_js_1 = __importDefault(require("../routes/user.routes.js"));
const app = (0, express_1.default)();
app.use(express_1.default.json());
//configure session
app.use((0, express_session_1.default)({
    secret: 'my-secret-key',
    resave: false,
    saveUninitialized: false,
    cookie: {
        maxAge: 1000 * 60 * 30,
        httpOnly: true,
        secure: false
    }
}));
// Registration Routes
app.use('/api', user_routes_js_1.default);
app.get('/', (req, res) => {
    res.send('Authetication and Authorization Demo');
});
app.listen(5000, () => {
    console.log("server started");
});
