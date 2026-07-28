import db from "../config/db.js";

export async function getAllCategories(){
    
    const result = await db.query("SELECT * FROM categories");
    
    return result.rows;
}


export async function getCategoryById(categoryid){
    
    const result = await db.query(`

            SELECT 
                p.productid,
                p.productname,
                p.price,
                p.rating,
                p.description,
                p.imageurl,
                c.categoryname
            FROM products p 
            INNER JOIN categories c 
                ON p.categoryid = c.categoryid
            WHERE p.categoryid = $1
        `, 
        [categoryid]
    );

    return result.rows;
}
