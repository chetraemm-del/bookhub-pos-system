
require("dotenv").config();

const dns = require("node:dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const mongoose = require("mongoose");
const fs = require("fs");
const path = require("path");

const Product = require("./models/product.model");
const cloudinary = require("./utils/cloudinary");

const uploadToCloudinary = (filePath) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "bookhub/products",
        resource_type: "image",
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );

    stream.end(fs.readFileSync(filePath));
  });
};

const migrateImages = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("Connected to MongoDB Atlas.");

    const products = await Product.find({
      imageUrl: { $exists: true, $ne: "" },
    });

    const localProducts = products.filter(
      (product) => !product.imageUrl.startsWith("http")
    );

    console.log(`Found ${localProducts.length} local images.`);

    let success = 0;
    let failed = 0;
    let skipped = 0;

    for (const product of localProducts) {
      const filePath = path.join(
        __dirname,
        "upload",
        product.imageUrl
      );

      if (!fs.existsSync(filePath)) {
        console.log(`SKIPPED: ${product.name} - File not found`);
        skipped++;
        continue;
      }

      let uploadedImage = null;

      try {
        uploadedImage = await uploadToCloudinary(filePath);

        const updated = await Product.updateOne(
          {
            _id: product._id,
            imageUrl: product.imageUrl,
          },
          {
            $set: {
              imageUrl: uploadedImage.secure_url,
              imagePublicId: uploadedImage.public_id,
            },
          }
        );

        if (updated.modifiedCount !== 1) {
          await cloudinary.uploader.destroy(uploadedImage.public_id);
          throw new Error("Database update was not completed.");
        }

        console.log(`SUCCESS: ${product.name}`);
        success++;
      } catch (error) {
        if (uploadedImage?.public_id) {
          try {
            await cloudinary.uploader.destroy(uploadedImage.public_id);
          } catch (cleanupError) {
            console.error("Cloudinary cleanup failed:", cleanupError.message);
          }
        }

        console.error(`FAILED: ${product.name} - ${error.message}`);
        failed++;
      }
    }

    console.log("\n========== MIGRATION SUMMARY ==========");
    console.log(`Successful: ${success}`);
    console.log(`Failed: ${failed}`);
    console.log(`Skipped: ${skipped}`);
    console.log("=======================================");
  } catch (error) {
    console.error("Migration error:", error);
  } finally {
    await mongoose.disconnect();
    console.log("MongoDB disconnected.");
  }
};

migrateImages();
