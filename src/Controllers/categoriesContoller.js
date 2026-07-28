import { getAllCategories, getCategoryById } from "../models/categoryModel.js"

export async function getCategories(req, res){

    try{
        const categories = await getAllCategories();
        res.status(200).json(categories);

    } catch(error){
        res.status(500).json({
            message: error.message
        });
    }
}

export async function CategoryById(req, res){
    
    try{
        const categoryId = req.params.id;
        const product = await getCategoryById(categoryId);

        res.status(200).json(product);
    } catch(error){
        res.status(500).json({
            message: error.message
        });
    }
}