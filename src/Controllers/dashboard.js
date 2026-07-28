import { countOrders, countWishlist, countCart, recentOrder } from "../models/userModel.js";


export async function getDashboard(req,res){

    const userId = req.user.id;

    const totalOrders = await countOrders(userId);
    const wishlistItems = await countWishlist(userId);
    const cartItems = await countCart(userId);
   

    res.status(200).json({
        totalOrders: Number(totalOrders.count),
        wishlistItems: Number(wishlistItems.count),
        cartItems: Number(cartItems.count),
        rewardPoints:0
    });
}