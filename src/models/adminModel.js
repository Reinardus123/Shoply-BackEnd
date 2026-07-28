import db from "../config/db.js";


export async function createCategories(categoryname, imageurl){

    const result = await db.query(
        "insert into categories(categoryname,imageurl)values($1,$2) returning *",
        [categoryname, imageurl]
        
    );

    return result.rows[0];
}

export async function getCategories(){

    const result = await db.query(
        `
        select 
            c.categoryname,
            c.imageurl,
            (
                select count(*)
                from products p
                where p.categoryid = c.categoryid
            ) as products 
            from categories c
        `
    );
    return result.rows;
}

export async function createProduct(productname, price, description, imageurl, categoryid, rating){

    const result = await db.query(
        "insert into products(productname, price, description, imageurl, categoryid, rating) values($1,$2,$3,$4,$5,$6) returning *",
        [productname, price, description, imageurl, categoryid, rating ]
    );

    return result.rows[0];
}


export async function getProducts(page, limit, search, category, status){

    const offset = (page-1) * limit;

    const result = await db.query(
        `
        select 
            p.productid,
            p.productname,
            p.price,
            p.description,
            p.imageurl,
            p.status,
            c.categoryname
        from products p 
        inner join categories c 
        on p.categoryid = c.categoryid

        where 
            ($1 = '' or lower(p.productname) like lower('%' || $1 || '%'))
        and ($2 = '' or c.categoryname = $2)
        and ($3 = '' or p.status = $3)

        order by p.productid desc 

        limit $4
        offset $5
        `,[search, category, status, limit, offset]
    );
    
    const countResult = await db.query(
        `
        select count(*) as total 
        from products p
        join categories c 
        on p.categoryid = c.categoryid

        where 
            ($1 = '' or lower(p.productname) like lower('%' || $1 || '%'))
        and ($2 = '' or c.categoryname = $2)
        and ($3 = '' or p.status = $3)
        `,[search, category, status]
    );
    const totalProducts = Number(countResult.rows[0].total);

    return {
        products: result.rows,
        totalProducts,
        totalPage: Math.ceil(totalProducts / limit ),
        currentPage: page
    };
}


export async function deleteCategory(categoryid){

    const result = await db.query(

        `
        delete from categories 
        where categoryid = $1        
        `,[categoryid]
    );
    return result.rowCount;
}

export async function updateProduct(productid, productname, price, description, imageurl, categoryid){

    const result = await db.query(

        `
        update products 
        set 
            productname = $2,
            price = $3,
            description = $4,
            imageurl = $5,
            categoryid = $6
        where productid = $1
        returning *
        
        `,[productid, productname, price, description, imageurl, categoryid]
    );

    return result.rows[0];
}

export async function updateCategory(categoryid, categoryname, imageurl){

    const result = await db.query(
        `
        update categories
        set 
            categoryname = $1,
            imageurl = $2, 
        where categoryid = $1
        returning *
        `,[categoryid, categoryname, imageurl]
    );

    return result.rows[0];
}


export async function createProductVariant(productid, size, stock){

    const result = await db.query(
        "insert into productvariant(productid, size, stock) values($1, $2, $3) returning *",
        [productid, size, stock ]
    );

    return result.rows[0];
}


export async function deleteProductVariant(variantid){

    const result = await db.query(
        `
        delete from productvariant
        where variantid = $1
        `,[variantid]
    );
    return result.rowCount;
}

export async function updateProductVariant(variantid, size, stock){

    const result = await db.query(
        `
        update productvariant
        set 
            size = $2,
            stock = $3
        where variantid = $1
        returning *
        `,[variantid, size, stock]
    );

    console.log("Update Result: ", result.rows);

    return result.rows[0];
}

export async function getProductVariant(productid){

    const result = await db.query(
        `
        select 
           variantid,
           size,
           stock
        from productvariant
        where productid = $1
        order by size asc
        `,[productid]
    );

    return result.rows;
}

export async function deleteProducts(productid){

    const result = await db.query(
        `
        update products
        set status = 'Inactive'
        where productid = $1
        `,[productid]
    );
    return result.rows[0];
}


export async function restoreProducts(productid){

    const result = await db.query(
        `
        update products
        set status = 'Active'
        where productid = $1
        `,[productid]
    );

    return result.rows[0];
}

export async function getProductById(productid){

    const result = await db.query(
        `
        select 
            p.productid,
            p.productname,
            p.price,
            p.description,
            p.categoryid,
            p.imageurl
        from products p
        where p.productid = $1
        `,[productid]
    )
    return result.rows[0];
}


