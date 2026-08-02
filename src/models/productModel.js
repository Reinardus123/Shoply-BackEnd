import db from "../config/db.js";

export async function getAllProducts(userid, category, limit, page ){

    const offset = (page-1) * limit;

    const result = await db.query(`

            select 
                p.productid,
                p.productname,
                p.description,
                p.price,
                p.imageurl,
                p.rating,
                c.categoryname,
                w.wishlistid,
            case
                when w.wishlistid is null
                then false
                else true
            end as "iswishlist"
            from products p
            inner join categories c 
                on p.categoryid = c.categoryid
            left join wishlist w
                on p.productid = w.productid
                and w.userid = $1
            where p.status = 'Active' 
                and ($2 = 'All' or c.categoryname = $2)
            order by p.productid
            limit $3
            offset $4
        `,
        [userid, category, limit, offset]
    );

    const countResult = await db.query(
        `
        select count(*) as total
        from products p
        join categories c 
        on p.categoryid = c.categoryid

        where 
            p.status = 'Active'
            and ($1 = 'All' or c.categoryname= $1)
        `,[category]
    );
    const totalProducts = Number (countResult.rows[0].total);

    return {
        products: result.rows,
        totalProducts,
        totalPage: Math.ceil(totalProducts /  limit),
        currentPage: page
    };
        
}   

export async function ProductById(productid){
    
    const result = await db.query(`
        
        select 
            p.productid,
            p.productname,
            p.description,
            p.price,
            p.imageurl,
            p.rating,
            c.categoryname
        from products p
        inner join categories c
            on p.categoryid = c.categoryid
        where p.productid = $1 and p.status = 'Active'
        `,[productid]
    );

    return result.rows;
}

export async function ProductVariant(productid){
    
    const result = await db.query(`
        
        select 
            variantid,
            size,
            stock
        from productvariant
        where productid = $1
        order by
            case 
                when size ~ '^[0-9]+(\.[0-9]+)?$'
                    then lpad (size, 10, '0')
            else
                case size 
                    when 'XS' then '01'
                    when 'S'  then '02'
                    when 'M'  then '03'
                    when 'L'  then '04'
                    when 'XL' then '05'
                    when 'XXL' then '06'
                    when 'XXXL' then '07'
                end
            end
        `,[productid]
    );
    
    return result.rows;
}

export async function findProducts(categoryid, search=""){

    const result = await db.query(

        `
        select * 
        from products
        where categoryid = $1
        and productname ilike $2 and status = 'Active'
        `, [categoryid, `%${search}%`]
    );

    return result.rows;
}