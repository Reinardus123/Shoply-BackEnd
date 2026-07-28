import bcrypt from "bcrypt";
import passport from "passport";
import jwt from "jsonwebtoken";
import { findUserByEmail, createUser } from "../models/userModel.js";

const saltRounds = 10;

//REGISTER USER
export async function register(req, res){

    const {email, password, username, phonenumber, confirmPassword, dateofbirth, gender, address, role} = req.body;

    try{
        const existingUser = await findUserByEmail(email);
        if(existingUser){
            return res.status(400).json({
                message: "Email has been used"
            });
        }
        const hashedPassword = await bcrypt.hash(password, saltRounds);
        const user = await createUser(email, hashedPassword, username, phonenumber, dateofbirth, gender, address, role);
        
        res.status(201).json({
            message:"Register Success",
            user,
        });

    } catch(error){
        res.status(500).json({
            message: error.message
        });
    }
}


//LOGIN SUCCESS  
export async function getLogin(req, res){
    res.status(200).json({
        message: "Login Success",
        user: req.user,
    });
}

//PostLogin
export async function postLogin(req, res){

    try{
        const {email, password} = req.body;

        const user = await findUserByEmail(email);

        if(!user){
            return res.status(404).json({
                message: "User Not Found",
            });
        }

        const isMatch = await bcrypt.compare(
            password, user.password
        );

        if(!isMatch){
            return res.status(401).json({
                message: "Invalid Credentials"
            });
        }

        const token = jwt.sign({
            id: user.id,
            role: user.role,
            email: user.email,
        },
            process.env.JWT_SECRET,
        {
            expiresIn: "1d",
        }
    );

    return res.status(200).json({
        succes: true,
        token,
        user,
    });
    } catch(error){
        return res.status(500).json({
            message: error.message,
        });
    }
}

export async function logout(req, res){
    return res.status(200).json({
        message: "Logout Success"
    });
}
