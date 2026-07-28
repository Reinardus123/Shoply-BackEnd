import db from "../config/db.js";

export async function getCart(userid){

    const result = await db.query(
        `
        select 
            c.cartid,
            c.quantity,
            p.productid,
            p.productname,
            p.imageurl,
            p.price,
            pv.variantid,
            pv.size
        from cart c
        inner join productvariant pv
            on c.variantid = pv.variantid
        inner join products p
            on pv.productid = p.productid 
        where c.userid = $1
        `, [userid]
    );

    return result.rows;
}

export async function createOrder(userid, totalAmount){

    const result = await db.query(

        `
        insert into orders(userid,total_amount, status)
        values($1, $2, 'pending') returning * 
        `, [userid, totalAmount]
    );

    return result.rows[0];
}


export async function createOrderItem(orderid, productid, quantity, price, variantid){

    const result = await db.query(

        `
        insert into orderitems(orderid, productid, quantity, price, variantid)
        values($1, $2, $3, $4, $5) returning *
        `,[orderid, productid, quantity, price, variantid]
    );

    return result.rows[0];
}

export async function clearCart(userid){

    await db.query(
        `
        delete from cart
        where userid = $1
        `,[userid]
    );
}

export async function getOrderId(orderid){

    const result = await db.query(

        `
        select 
            o.orderid,
            o.total_amount,
            o.status,
            o.created_at,
            
            oi.quantity,
            oi.price,

            p.productid,
            p.productname,
            p.imageurl,
            

            pv.size

        from orders o

        inner join orderitems oi
            on o.orderid = oi.orderid 

        inner join products p 
            on oi.productid = p.productid

        left join productvariant pv
            on oi.variantid= pv.variantid 

        where o.orderid = $1
        
        `,[orderid]
    );

    return result.rows;
}

export async function updatestock(variantid, quantity){

    const result = await db.query(
        `
        update productvariant
        set stock = stock - $1
        where variantid = $2
        returning *
        `,[quantity, variantid]
    ); 

    return result.rows[0];
}