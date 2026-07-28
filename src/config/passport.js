import passport from "passport";
import{Strategy} from "passport-local";
import bcrypt from "bcrypt";
import db from "./db.js";
import { findUserByEmail } from "../models/userModel.js";


passport.use(
    "Local",
    new Strategy(async function verify(email, password, cb) {
        try{
            const user = await findUserByEmail(email);
            if(!user){
                return cb(null, false);
            }
            const storeHashedPassword = user.password;
            bcrypt.compare(password, storeHashedPassword, (err, valid) => {
                if(err){
                    return cb(err);
                }
                if(valid){
                    return cb(null, user);
                }else{
                    return cb(null, false);
                }
            });
            
        } catch(err){
            console.log(err);
        }
    })
);

passport.serializeUser((user, cb) => {
    cb(null, user);
}); 

passport.deserializeUser((user, cb) => {
    cb(null, user);
})

export default passport;