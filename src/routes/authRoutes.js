import express from "express";
import passport from "passport";

import{register, logout, postLogin} from "../Controllers/authController.js";
import jwtMiddleWare, { adminMidleWare } from "../middleware/jwtMiddleWare.js";
import authMiddleWare from "../middleware/jwtMiddleWare.js";
import { getProfile,getOrderByUserId, getMyOrders, updateProfile } from "../Controllers/profileController.js";
import { getAllGender } from "../models/userModel.js";
import { getCategories, CategoryById } from "../Controllers/categoriesContoller.js";
import { getProduct, getProductById, getProducts } from "../Controllers/productController.js";
import { addCart, deleteItemById, getCartByUser } from "../Controllers/cartController.js";
import { addWishlist, deleteWishlist, getWishlist } from "../Controllers/wishlishtController.js";
import { optionalMiddleWare } from "../middleware/jwtMiddleWare.js";
import {checkoutItems, getOrderById } from "../Controllers/checkoutController.js";
import { createPayment, notification } from "../Controllers/paymentController.js";
import { getDashboard } from "../Controllers/dashboard.js";
import { adminGetProductById, createCategory, createProducts, createVariant, deleteCategories, deleteProduct, deleteVariant, editCategory, editProduct, editVariant, getAllCategories, getAllProducts, getVariant, restoreProduct } from "../Controllers/adminController.js";
import upload from "../middleware/upload.js";
import categoryupload from "../middleware/categoryuploads.js";


const router = express.Router();

//REGISTER  
router.post("/register",register);

//LOGOUT 
router.get("/logout", logout);

//LOGIN
router.post("/login",postLogin, jwtMiddleWare);

//GET PROFILE
router.get("/profile",authMiddleWare, getProfile);

router.put("/update/profile/:id", authMiddleWare, updateProfile);

//GET ALL CATEGORIES
router.get("/categories", getCategories);

//GET CATEGORY BY ID 
router.get("/category/:id/products",CategoryById);

//GET ALL PRODUCTS
router.get("/products",optionalMiddleWare, getProduct);

//FIND PRODUCTS     
router.get("/category/:id/findproducts", getProducts);

//GET PRODUCT BY ID
router.get("/product/:id",getProductById);

//ADD CART
router.post("/cart", authMiddleWare, addCart);

//GET CART BY USER ID 
router.get("/cart",authMiddleWare, getCartByUser);

//DELETE BY CART ID
router.delete("/cart/:cartid", authMiddleWare, deleteItemById);

//ADD WISHLIST
router.post("/wishlist", authMiddleWare, addWishlist);

//GET WISHLIST
router.get("/wishlist", authMiddleWare, getWishlist);

//DELETE WISHLIST
router.delete("/wishlist/:wishlistid",authMiddleWare, deleteWishlist);

//CHECKOUT ITEMS
router.post("/checkout", authMiddleWare, checkoutItems);

//GET RECENT ORDERS
router.get("/orders/recent",authMiddleWare, getOrderByUserId);

//GET ALL MY ORDERS 
router.get("/myorders",authMiddleWare, getMyOrders);

//GET ORDER BY ID
router.get("/orders/:orderid",authMiddleWare, getOrderById);

//GET dashboard
router.get("/dashboard",authMiddleWare, getDashboard);

//WEBHOOK
router.post("/payments/notification", notification);

//PAYMENT 
router.post("/payments/:orderid",authMiddleWare, createPayment);

//CREATE CATEGORY
router.post("/admin/createcategory", authMiddleWare,  adminMidleWare, categoryupload.single("image"), createCategory);

//GET PRODUCT
router.get("/admin/product", authMiddleWare, adminMidleWare, getAllProducts);

//UPDATE PRODUCT    
router.put("/admin/product/:productid", authMiddleWare,  upload.single("image"), adminMidleWare, editProduct);

//CREATE PRODUCT
router.post("/admin/product", authMiddleWare, adminMidleWare,  upload.single("image"), createProducts);

router.put("/admin/deleteProduct/:productid", authMiddleWare, adminMidleWare, deleteProduct);

//GET CATEGORY
router.get("/admin/categories",  authMiddleWare,  adminMidleWare, getAllCategories);

//DELETE CATEGORY 
router.delete("/admin/categories/:categoryid", authMiddleWare, adminMidleWare ,deleteCategories);

//UPDATE CATEGORY
router.put("/admin/categories/:categoryid", authMiddleWare, upload.single("image"), adminMidleWare, editCategory);

//CREATE 
router.post("/admin/productvariant", authMiddleWare, adminMidleWare, createVariant);

//RESTORE PRODUCT
router.put("/admin/restoreProduct/:productid", authMiddleWare, adminMidleWare, restoreProduct);

//GET PRODUCT BY ID
router.get("/admin/product/:productid",authMiddleWare, adminMidleWare, upload.single("image"), adminGetProductById);

//GET VARIANT BY ID
router.get("/admin/productvariant/product/:productid", authMiddleWare, adminMidleWare, getVariant);

//DELETE VARIANT
router.delete("/admin/productvariant/:variantid",authMiddleWare, adminMidleWare, deleteVariant);

router.put("/admin/productvariant/:variantid",authMiddleWare, adminMidleWare, editVariant);
export default router;
