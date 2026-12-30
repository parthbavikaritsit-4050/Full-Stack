import type { AuthUser } from "./auth";
import 'express-session';


declare module 'express-session' {
    interface SessionData {
        user?:AuthUser
    }
}