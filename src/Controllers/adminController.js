import { createCategories, createProduct, getProducts, getCategories, deleteCategory, updateProduct, createProductVariant, updateProductVariant, getProductVariant, deleteProductVariant, restoreProducts, getProductById, deleteProducts  } from "../models/adminModel.js";


export async function getAllCategories(req, res){

    try{
        const categories = await getCategories();
        res.status(200).json(categories);
    } catch(error){
        res.status(500).json({
            message: error.message
        });
    }
}

export async function getAllProducts(req, res){

    try{

        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;

        const search = req.query.search || "";
        const category = req.query.category || "";
        const status = req.query.status || "";

        const products = await getProducts(
            page,
            limit,
            search,
            category,
            status
        );
        res.status(200).json(products);

    } catch(error){
        res.status(500).json({
            message: error.message
        });
    }
    
}

export async function createProducts(req, res){

    const {productname, price, description, categoryid, rating} = req.body;
    const imageurl = "/uploads/" + req.file.filename;    
    try{

        const product = await createProduct(productname, price, description, imageurl, categoryid, rating);

        res.status(200).json({
            message: "Product has been added",
            product
        });

    } catch(error){
        res.status(500).json({
            message: error.message
        });
    }
}

export async function createCategory(req, res){

    const {categoryname} = req.body;

    const imageurl = "/categoryuploads/" + req.file.filename;

    try{
        const category = await createCategories(categoryname, imageurl);

        res.status(200).json({
            message: "Category has been added",
            category
        });

    } catch(error){
        res.status(500).json({
            message: error.message
        });
    }
}

export async function deleteProduct(req, res){

    try{
        const {productid} = req.params;
        const deleteProduct = await deleteProducts(productid);

        res.status(200).json({
            message : "Product has been deleted"
        });

    } catch(error){
        res.status(500).json({
            message: error.message
        });
    }

}

export async function deleteCategories(req, res){

    try{
        const {categoryid} = req.body;
        const deletecategory = await deleteCategory(categoryid);

        res.status(200).json({
            message : "Category has been deleted"
        });

    } catch(error){
        res.status(500).json({
            message: error.message
        });
    }

}

export async function editProduct(req, res){

    try{
        const {productid} = req.params; 

        const {productname, price, description, categoryid, rating} = req.body;

        const oldProduct = await getProductById(productid);

        console.log(req.body);

        if(!oldProduct){
            return res.status(404).json({
                message: "Product Not Found"
            });
        }

        const imageurl = req.file 
            ? `/uploads/${req.file.filename}` 
            : oldProduct.imageurl;

        const product = await updateProduct(productid, productname, price, description, imageurl, categoryid, rating);
        return res.status(200).json({
            message: "Product updated successfully",
            product
        });

    } catch(error){
        res.status(500).json({
            message: error.message
        });
    }
}

export async function editCategory(req, res){

    try{
        const {categoryid} = req.params; 

        const {categoryname, imageurl} = req.body;

        const category = await updateProduct(categoryid,categoryname, imageurl);

        if(!product){
            return res.status(404).json({
                message: "Category not found"
            });
        }
        res.status(200).json(category);
    } catch(error){
        res.status(500).json({
            message: error.message
        });
    }
}

export async function getVariant(req, res){

    try{

        const {productid} = req.params;

        const products = await getProductVariant(productid);

        res.status(200).json({
            products
        });

    } catch(error){
        res.status(500).json({
            message: error.message
        });
    }
}

export async function deleteVariant(req, res){

    try{
        const {variantid} = req.params;

        const deleteVariant = await deleteProductVariant(variantid);

        res.status(200).json({
            deleteVariant,
            message: "Variant has been deleted"
        });
        
    } catch(error){
        res.status(500).json({
            mesage : error.message
        });
    }
}

export async function createVariant(req, res){

    try{
        
        const {productid, size, stock}= req.body;

       const productvariant = await createProductVariant(
            productid,
            size,
            stock
       );

       console.log(productvariant);

        res.status(201).json({
            productvariant
        });
 
    } catch(error){
        res.status(500).json({
            message: error.mesage
        });
    }
}

export async function editVariant(req, res){

    try{

        const {variantid} = req.params;

        const {size, stock} = req.body;

        console.log("req.params =", req.params);
        console.log("req.body =", req.body);

        const updateVariant = await updateProductVariant(variantid, size, stock);

        res.status(200).json({
            updateVariant
        });
 
    } catch(error){
        res.status(500).json({
            meessage: error.message
        });
    }
}

export async function restoreProduct(req, res){

    try{
        const {productid} = req.params;

        const restoreproduct = await restoreProducts(productid);

        res.status(200).json({
            message: "Product Restored",
            restoreproduct
        });

    } catch(error){
        res.status(500).json({
            message: error.message
        });
    }
}

export async function adminGetProductById(req, res){

    try{
        const {productid} = req.params;

        const product = await getProductById(productid);

        res.status(200).json({
            product
        });
    } catch(error){

        res.status(500).json({
            message: error.message
        });
    }
}