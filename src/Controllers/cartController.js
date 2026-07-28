import { addToCart, getCartByUserId, deleteItem  } from "../models/cartModel.js";

export async function addCart(req, res){
    
    try{
        const userid = req.user.id;
        console.log(userid)
        const {variantid, quantity} = req.body;

        const cart = await addToCart(
            userid, 
            variantid, 
            quantity
        );

        res.status(200).json(cart);
    } catch(error){
        res.status(500).json({
            message: error.message
        });
    }
}


export async function getCartByUser(req, res){

    try{
        const userid = req.user.id;
        const cart = await getCartByUserId(userid);
        console.log(cart);
        res.status(200).json(cart);

    } catch(error){
        res.status(500).json({
            message: error.message
        });
    }
}

export async function deleteItemById(req, res){

    try{
        const {cartid} = req.params;
        const userid = req.user.id;

        const result = await deleteItem(cartid, userid);

        if(!result){
            return res.status(400).json({
                message: "Cart Item not found"
            })
        }

        res.status(200).json({
            message: "Item removed from cart",
            cart: result
        });
    } catch(error){
        res.status(500).json({
            message: error.message
        });
    }
}