import snap from "../config/midtrans.js";
import { getOrderPayment, updateStatus } from "../models/paymentModel.js";


export async function createPayment(req, res){
    
    try{
        
        const {orderid} = req.params;

        const order = await getOrderPayment(orderid);

        if(!order){
            return res.status(404).json({
                message: "Order not found"
            });
        }

        const parameter ={
            transaction_details:{
                order_id: order.orderid,
                gross_amount: Number(order.total_amount)
            },

            customer_details:{
                first_name: order.username,
                email: order.email
            },

            expiry: {
                unit: "day",
                duration: 1
            }
        };

        const transaction = await snap.createTransaction(parameter);

        res.status(200).json({
            snapToken: transaction.token
        });


    } catch(error){
        
        res.status(500).json({
            message: error.message
        });
    }
}


export async function notification(req,res){

        console.log("WEBHOOK MASUK");
        console.log(req.body);
    try{
        const statusResponse = 
            await snap.transaction.notification(req.body);
        
        console.log(statusResponse);

        const {order_id, transaction_status, fraud_status} = statusResponse;

        switch(transaction_status){

            case "capture":
                if(fraud_status === "accept"){
                    await updateStatus(order_id, "Completed");
                }

                break;
            
            case "settlement":
                await updateStatus(order_id, "Completed");

                break;
            
            case "pending":
                await updateStatus(order_id, "pending");

                break;

            case "expire":
                await updateStatus(order_id, "Expired");

                break;

            case "cancel":
                await updateStatus(order_id, "Cancelled");

                break;
        }

        

        res.status(200).json({
            message: "OK"
        });

    } catch(error){
        console.log(error)
        res.status(500).json({
            message: "Webhook Failed",
            error: error.message
        });
    }
}