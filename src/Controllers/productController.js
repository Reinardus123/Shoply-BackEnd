import { findProducts, getAllProducts,ProductById, ProductVariant} from "../models/productModel.js";

export async function getProduct(req, res){

    try{
        const userid = req.user?.id || null;
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) ||10;
        const category = req.query.category || "All"

        const products = await getAllProducts(userid, category, limit, page);
        res.status(200).json(products)
    } catch(error){
        res.status(500).json({
            message: error.message
        });
    }
}


export async function getProductById(req, res){
    
    try{
        const {id} = req.params;
        const product = await ProductById(id);
        const variants = await ProductVariant(id);

        console.log(product);
       
        
        res.status(200).json({product, variants});
        
    } catch(error){
        res.status(500).json({
            message: error.message
        });
    }
}

export async function getProducts(req,res){

    try{

        const {id} = req.params;
        const {search} = req.query;

        console.log(req.query.search);

        const products = await findProducts(id, search);

        res.status(200).json({products});
    } catch(error){
        
        res.status(500).json({
            message: error.message
        });
    }
}

