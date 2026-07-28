import { getCart, createOrder, createOrderItem, getOrderId, clearCart, updatestock } from "../models/checkoutModel.js";

export async function checkoutItems(req, res){

    try{
        const userid = req.user.id;

        const cartItems = await getCart(userid);

        if(cartItems.length === 0){
            return res.status(400).json({
                message: "Cart is Empty"
            });
        }

        console.log(cartItems);

        let totalAmount = 0;

        cartItems.forEach(item => {
            totalAmount += item.price * item.quantity;
        });

        const order = await createOrder(userid, totalAmount);

        for(const item of cartItems){

        const stock = await updatestock(item.variantid, item.quantity);

        if(!stock){
            return res.status(404).json({
                message : `{item.productname} stock is not enough`
            });
        }
            await createOrderItem(
                order.orderid,
                item.productid,
                item.quantity,
                item.price,
                item.variantid
            );
        }

        console.log(order);

        await clearCart(userid);


        res.status(200).json({
            messsage: "Checkout Success",
            order
        });

    } catch(error){
        console.log(error);
        res.status(500).json({
            message: error.message,
            detail: error
            
        });
    }
}

export async function getOrderById(req, res){

    try{
        const {orderid} = req.params;
        const userid = req.user.id;

        const rows =  await getOrderId(orderid);
        console.log(rows);

       if(rows.length === 0){
        return res.status(400).json({
            message: "order not found"
        });
       }

       const order = {
            orderid: rows[0].orderid,
            status: rows[0].status,
            created_at: rows[0].created_at,
            total_amount: Number(rows[0].totalAmount),
            items: rows
       };
       res.status(200).json(order);

    } catch(error){
        console.log(error);
        res.status(500).json({
            message: error.message
        })
    }
}