import db from "../config/db.js";

export async function addToCart(userid, variantid, quantity){

    const result = await db.query(
        `
        insert into cart(
            userid, 
            variantid, 
            quantity
        )
        values($1, $2, $3)
        returning *
        `,
        [userid, variantid, quantity]
    );

    return result.rows[0];
}

export async function getCartByUserId(userid){

    const result = await db.query(
        `
        select 
            c.cartid,
            c.quantity,
            p.productid,
            p.productname,
            p.price,
            p.imageurl,
            pv.variantid,
            pv.size
        from cart c
        inner join productvariant pv
            on c.variantid = pv.variantid
        inner join products p
            on pv.productid = p.productid
        where c.userid = $1
        `,
        [userid]
    );
    return result.rows;
}


export async function deleteItem(cartid, userid){
    
    const result = await db.query(
        `
        delete from cart
        where cartid = $1
        and userid = $2
        returning *
        `,
        [cartid, userid]);

    return result.rows[0];
}