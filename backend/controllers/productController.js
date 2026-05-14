import { v2 as cloudinary } from "cloudinary";
import productModel from "../models/productmodel.js";
import { error } from "console";

const addProduct = async (req, res) => {
  let productData; // ✅ define outside try
  try {
    const {
      name,
      description,
      price,
      category,
      subCategory,
      sizes,
      bestseller
    } = req.body || {};

    // ✅ Safe file access
    const image1 = req.files.image1 && req.files.image1[0];
    const image2 = req.files.image2 && req.files.image2[0];
    const image3 = req.files.image3 && req.files.image3[0];
    const image4 = req.files.image4 && req.files.image4[0];

    const images = [image1, image2, image3, image4].filter((item)=> item !== undefined);
    console.log("image",req.files)

    //if (images.length === 0) {
      //return res.json({ success: false, message: "No images uploaded" });
    //}

    // ✅ Upload images
    const imagesUrl = await Promise.all(
      images.map(async (item) => {
        if (!item.path) throw new Error("File path missing");

        const fixedPath = item.path.replace(/\\/g, "/");

        const result = await cloudinary.uploader.upload(fixedPath, {
          resource_type: "image",
        });

        return result.secure_url;
      })
    );
    // ✅ SAFE parsing
    let parsedSizes = [];
    try {
      parsedSizes = JSON.parse(sizes || "[]");
    } catch {
      console.log("⚠️ sizes not JSON, using raw value");
      parsedSizes = sizes;
    }

    // ✅ Create productData
    productData = {
      name,
      description,
      price,
      category,
      subCategory,
      sizes: parsedSizes,
      bestseller: bestseller === "true" ? true : false,
      image: imagesUrl,
      date:Date.now()
    };

    console.log("✅ PRODUCT DATA:", productData);
    const product = new productModel(productData);
    await product.save()

    res.json({success:true,message: "Product Added"})

    res.json({
      success: true,
      images: imagesUrl,
    });

  } catch (error) {
    console.error("🔥 MAIN ERROR:", error);

    console.log("❌ PRODUCT DATA AT ERROR:", productData); // now safe

    res.json({
      success: false,
      message: error.message,
    });
  }
};
export default addProduct;
//function for list product
const listProduct =async(req,res)=>{
  try{
    const products = await productModel.find({});
    res.json({success:true,products})
  }catch(error){
   console.log(error)
   res.json({ success: false,message:error.message})
  }
}
//funtion for add product
const removeProduct =async(req,res)=>{
  try{
    await productModel.findByIdAndDelete(req.body.id)
    res.json({success:true,message:"Remove"})
  }catch(error){
   console.log(error)
   res.json({success:false,message:error.message})
  }
}
//funtion for single product
const singleProduct =async(req,res)=>{
 try{  
  const { productId } = req.body
  const product = await productModel.findById(productId)
  res.json({ success: true,product})

 }catch(error){
  console.log(error)
  res.json({success:false,message:error.message})
 }
}
export {listProduct,addProduct,removeProduct,singleProduct}