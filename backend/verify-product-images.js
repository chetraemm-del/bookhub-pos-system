
require("dotenv").config();

const dns = require("node:dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const mongoose = require("mongoose");
const Product = require("./models/product.model");

const verifyImages = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);

    const products = await Product.find(
      { imageUrl: { $exists: true, $ne: "" } },
      "name imageUrl imagePublicId"
    ).lean();

    const cloudinaryImages = products.filter(
      (p) =>
        p.imageUrl.startsWith("https://res.cloudinary.com/") &&
        p.imagePublicId
    );

    const localImages = products.filter(
      (p) => !p.imageUrl.startsWith("http")
    );

    const invalidImages = products.filter(
      (p) =>
        p.imageUrl.startsWith("http") &&
        !p.imageUrl.startsWith("https://res.cloudinary.com/")
    );

    console.log("\n========== IMAGE VERIFICATION ==========");
    console.log(`Total products with images: ${products.length}`);
    console.log(`Cloudinary images: ${cloudinaryImages.length}`);
    console.log(`Remaining local images: ${localImages.length}`);
    console.log(`Other external images: ${invalidImages.length}`);
    console.log("========================================");

    if (localImages.length > 0) {
      console.log("\nRemaining local images:");
      console.table(localImages.map((p) => ({
        name: p.name,
        imageUrl: p.imageUrl,
      })));
    }

    if (invalidImages.length > 0) {
      console.log("\nOther external images:");
      console.table(invalidImages.map((p) => ({
        name: p.name,
        imageUrl: p.imageUrl,
      })));
    }
  } catch (error) {
    console.error(error);
  } finally {
    await mongoose.disconnect();
  }
};

verifyImages();
