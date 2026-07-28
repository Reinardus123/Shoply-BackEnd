import db from "../config/db.js";

export async function insertWishlist(userid, productid){

    const result = await db.query(
        `
        insert into wishlist(
            userid,
            productid
        )
        values($1, $2)
        returning *
        `,
        [userid, productid]
    );
    return result.rows[0];
}

export async function getAllWishlist(userid){

    const result = await db.query(
        `
        select 
            w.wishlistid,
            p.productid,
            p.productname,
            p.price,
            p.rating,
            p.imageurl,
            c.categoryname
        from wishlist w
        inner join products p
            on w.productid = p.productid
        inner join categories c
            on p.categoryid = c.categoryid
        where w.userid = $1
        order by w.wishlistid desc
        `,
        [userid]
    );

    return result.rows;
}

export async function deleteWishlistById(wishlistid, userid){

    const result = await db.query(

        `
        delete from wishlist
        where wishlistid = $1
        and userid = $2
        returning *
        `,
        [wishlistid, userid]
    );
    return result.rows[0];
}

