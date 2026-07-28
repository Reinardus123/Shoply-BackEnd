import { deleteWishlistById, getAllWishlist, insertWishlist } from "../models/wishlistModel.js";

export async function addWishlist(req, res){

    try{
        const userid = req.user.id;

        const {productid} = req.body;

        const wishlist = await insertWishlist(
            userid,
            productid
        );

        res.status(200).json(wishlist);
    } catch(error){
        res.status(500).json({
            message: error.message
        });
    }
}

export async function getWishlist(req, res){

    try{
        const userid = req.user.id;
        const wishlist = await getAllWishlist(userid);
        res.status(200).json(wishlist);
    }  catch(error){
        res.status(500).json({
            message: error.message
        });
    }
}

export async function deleteWishlist(req, res){

    try{
        const {wishlistid} = req.params;
        const userid = req.user.id;

        console.log("wishlistid = ",wishlistid);
        console.log("userid =",userid);


        const result = await deleteWishlistById(wishlistid, userid);

        return res.status(200).json({
            message: "Wishlist Added",
            data: result
        });

        if(!result){
            return res.status(400).json({
                message: "Cart Item not found"
            });
        }

    } catch(error){
        res.status(500).json({
            message: error.message
        });
    }
}