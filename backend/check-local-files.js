
require("dotenv").config();

const dns = require("node:dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const mongoose = require("mongoose");
const fs = require("fs");
const path = require("path");
const Product = require("./models/product.model");

const checkFiles = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);

    const products = await Product.find(
      { imageUrl: { $exists: true, $ne: "" } },
      "name imageUrl"
    ).lean();

    const missingFiles = [];
    const existingFiles = [];

    for (const product of products) {
      if (product.imageUrl.startsWith("http")) continue;

      const filePath = path.join(
        __dirname,
        "upload",
        product.imageUrl
      );

      if (fs.existsSync(filePath)) {
        existingFiles.push(product);
      } else {
        missingFiles.push(product);
      }
    }

    console.log("Existing Local Images:", existingFiles.length);
    console.log("Missing Local Images:", missingFiles.length);

    if (missingFiles.length > 0) {
      console.log("\nMissing Files:");
      console.table(missingFiles.map((p) => ({
        name: p.name,
        imageUrl: p.imageUrl,
      })));
    }

    await mongoose.disconnect();
  } catch (error) {
    console.error(error);
    await mongoose.disconnect();
    process.exitCode = 1;
  }
};

checkFiles();
