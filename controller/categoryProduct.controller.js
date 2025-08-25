const fs = require('fs');
const csv = require('csvtojson');
const CategoryModel = require('../model/category.model');
const ProductModel = require('../model/product.model');

class CategoryProductController {
  createCategory = async (req, res) => {
    try {
      const csvData = await csv().fromFile(req.file.path);
      const insertedProducts = [];
      const categoryMap = new Map();

      for (const item of csvData) {
        const { product, category, price } = item;

        if (!product || !category || !price) {
          console.warn("Skipping invalid row:", item);
          continue;
        }

        if (!categoryMap.has(category)) {
          let existingCategory = await CategoryModel.findOne({ name: category });
          if (!existingCategory) {
            existingCategory = await CategoryModel.create({ name: category });
            console.log(`Created category: ${category}`);
          }
          categoryMap.set(category, existingCategory._id);
        }

        const newProduct = await ProductModel.create({
          name: product,
          title: `${product} - ${category}`,
          categoryId: categoryMap.get(category),
          price: Number(price),
        });

        insertedProducts.push(newProduct);
        console.log("Inserted product:", newProduct);
      }

      res.status(201).json({
        message: "Categories and products imported successfully.",
         data: insertedProducts,
      });

    } catch (error) {
      console.error("Error importing data:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  };
}

module.exports = new CategoryProductController();
