
require("dotenv").config();

const dns = require("node:dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const mongoose = require("mongoose");
const Product = require("./models/product.model");

const checkImages = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);

    const products = await Product.find(
      {},
      "name imageUrl imagePublicId"
    ).lean();

    const localImages = products.filter(
      (p) => p.imageUrl && !p.imageUrl.startsWith("http")
    );

    const cloudinaryImages = products.filter(
      (p) => p.imageUrl?.startsWith("http")
    );

    const noImages = products.filter((p) => !p.imageUrl);

    console.log("Total Products:", products.length);
    console.log("Local Images:", localImages.length);
    console.log("Cloudinary Images:", cloudinaryImages.length);
    console.log("No Images:", noImages.length);

    console.log("\nProducts with Local Images:");
    console.table(
      localImages.map((p) => ({
        name: p.name,
        imageUrl: p.imageUrl,
      }))
    );

    await mongoose.disconnect();
  } catch (error) {
    console.error("Migration check failed:", error);
    process.exitCode = 1;
    await mongoose.disconnect();
  }
};

checkImages();
