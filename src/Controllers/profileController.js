import { findUserById, recentOrder, getAllMyOrders, updateUser } from "../models/userModel.js";

export async function getProfile(req,res){

    try{
        const userId = req.user.id;

        const user = await findUserById(userId);

        res.status(200).json(user);

    } catch(error){
        res.status(500).json({
            message: error.message
        });
    }
}


export async function getOrderByUserId(req, res){
 
    try{

        const userid = req.user.id;

        const orders = await recentOrder(userid);

        res.status(200).json(orders);

    } catch(error){
        res.status(500).json({
            message: error.message
        });
    }
}

export async function getMyOrders(req, res){

    try{
        const userid = req.user.id;

        const myOrders = await getAllMyOrders(userid);

        console.log(myOrders);

        res.status(200).json(myOrders);

    } catch(error){
        res.status(500).json({
            message: error.message
        });
    }
}

export async function updateProfile(req, res){

    try{
      const userid =  req.user.id;

        const{username, email, phonenumber, dateofbirth, address} = req.body;

        const oldProfile = await findUserById(userid);

        if(!oldProfile){
            return res.status(404).json({
                message: "User not found"
            });
        }

        const newProfile = await updateUser(userid, username, email, phonenumber, dateofbirth, address);

        return res.status(200).json({
            message: "Profile update successfully",
            newProfile
        });

    } catch(error){
        res.status(500).json({
            message: error.message
        });
    }
}


