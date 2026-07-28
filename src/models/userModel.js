import db from "../config/db.js";


 //FIND USER BY EMAIL
export async function findUserByEmail(email){

    const result = await db.query(
        "SELECT * FROM USERS WHERE EMAIL = $1",
        [email]
    );

    return result.rows[0];
}

 //CREATE USER
export async function createUser(email, password, username, phonenumber, dateofbirth, gender, role){
    
    const result = await db.query(
        "INSERT INTO users(email, password, username, phonenumber, dateofbirth, gender, address, role) VALUES($1, $2, $3, $4, $5, $6, $7, 'Customer') RETURNING *",
        [email, password, username, phonenumber, dateofbirth, gender, role]
    );

    return result.rows[0];
}

export async function findUserById(id){
    
    const result = await db.query(
       `SELECT id, username, email, phonenumber, dateofbirth, gender, address, role from users where id = $1`,
       [id]
    );

    return result.rows[0];
}

export async function getTotalOrders(id){

    const result = await db.query(
        `SELECT COUNT(*) FROM ORDERS WHERE userId = $1`,
        [userId]
    );

    return result.rows[0];
}

export async function getTotalWishlist(id){

    const result = await db.query(
        `SELECT COUNT(*) FROM WISHLIST WHERE userId = $1`,
        [userId]
    );
}

export async function getTotalCartItems(id){

    const result = await db.query(
        `SELECT COUNT(*) FROM CART WHERE userId = $1`,
        [userId]
    );
}

export async function getAllGender(id){
    const result = await db.query(
        `SELECT * FROM gender`
    );

    return result.rows;
}

export async function countOrders(userid){

    const result = await db.query(

        `
        select count(orderid)
        from orders
        where userid = $1
        `,[userid]
    );

    return result.rows[0];
}


export async function countWishlist(userid){

    const result = await db.query(

        `
        select count(wishlistid)
        from wishlist
        where userid = $1
        `,[userid]
    );

     return result.rows[0];
}

export async function countCart(userid){

    const result = await db.query(

        `
        select count(cartid)
        from cart
        where userid = $1
        `,[userid]
    );
     return result.rows[0];
}

export async function recentOrder(userid){

    const result = await db.query(
        
        `
        select 
            o.orderid,
            o.total_amount,
            o.status,
            o.created_at,

            (
                select p.productname
                from orderitems os
                inner join products p
                    on os.productid = p.productid
                where os.orderid = o.orderid
		        order by os.orderitemid asc
		        limit 1 
            ) AS first_product,

            (
                select count(*)
                from orderitems oi
                where oi.orderid = o.orderid
            ) AS total_items
            from orders o
            where o.userid = $1
            order by o.created_at desc
            limit 5
        `,[userid]
    );
   
    return result.rows;
}


export async function getAllMyOrders(userid){
    
    const result = await db.query(
        `
        select 
            o.orderid,
            o.total_amount,
            o.status,
            o.created_at,

            (
                select p.productname
                from orderitems os
                inner join products p
                    on os.productid = p.productid
                where os.orderid = o.orderid
		        order by os.orderitemid asc
		        limit 1 
            ) AS first_product,

            (
                select count(*)
                from orderitems oi
                where oi.orderid = o.orderid
            
            ) AS total_items
            from orders o
            where o.userid = $1
            order by o.created_at desc
        `,[userid]
    );
    return result.rows;
}

export async function updateUser(id, username, email, phonenumber, dateofbirth, address){

    const result =  await db.query(
        `
        update users 
        set 
            username = $2,
            email = $3,
            phonenumber = $4,
            dateofbirth = $5,
            address = $6
        where id = $1
        returning *
            
        `,[id, username, email, phonenumber, dateofbirth, address]
    );

    return result.rows[0];
}





