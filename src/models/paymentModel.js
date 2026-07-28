import db from "../config/db.js";

export async function getOrderPayment(orderid){

    const result = await db.query(

        `
        select
            o.orderid,
            o.total_amount,
            o.status,

            u.username,
            u.email
        from orders o

        inner join users u 
        on o.userid = u.id
        where o.orderid = $1
        `,[orderid]
    );

    return result.rows[0];
}

export async function updateStatus(orderid, status){
    
    const result = await db.query(
        `
        update orders 
        set status = $1
        where orderid = $2
        returning *;
        `,[status, orderid]
    );

    return result.rows[0];
}