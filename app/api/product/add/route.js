import connectDB from "@/lib/db";
import Product from "@/models/Product";
import { NextResponse } from "next/server";
import { v2 as cloudinary } from "cloudinary";
import { auth } from "@clerk/nextjs/server";

// Cloudinary configuration
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function POST(request) {
  try {
    // Database se connect karein
    await connectDB();

    // Clerk se logged-in user ki ID lein
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ success: false, message: "Please Login First" });
    }

    // Frontend se bheja gaya data nikaalein
    const formData = await request.formData();
    const name = formData.get("name");
    const description = formData.get("description");
    const category = formData.get("category");
    const price = formData.get("price");
    const offerPrice = formData.get("offerPrice");

    // Images nikaalein (4 images tak)
    const files = [];
    for (let i = 0; i < 4; i++) {
      const file = formData.get(`image${i}`);
      if (file && file !== "undefined" && file !== "null") {
        files.push(file);
      }
    }

    if (files.length === 0) {
      return NextResponse.json({ success: false, message: "Please upload at least 1 image" });
    }

    // Har image ko Cloudinary par upload karein
    const imageUrls = [];
    for (const file of files) {
      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);

      const uploadResult = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: "quickcart" }, // Cloudinary me 'quickcart' naam ka folder banega
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        );
        stream.end(buffer);
      });
      imageUrls.push(uploadResult.secure_url);
    }

    // MongoDB me save karne ke liye data taiyaar karein
    const productData = {
      userId,
      name,
      description,
      category,
      price: Number(price),
      offerPrice: Number(offerPrice),
      image: imageUrls,
      date: Date.now(),
    };

    // MongoDB me save karein
    const newProduct = new Product(productData);
    await newProduct.save();

    return NextResponse.json({ success: true, message: "Product Added Successfully!" });

  } catch (error) {
    console.error("Add Product Error:", error);
    return NextResponse.json({ success: false, message: error.message });
  }
}