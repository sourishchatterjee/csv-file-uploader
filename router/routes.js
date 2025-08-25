// ✅ CORRECT
const express = require("express");
const router = express.Router();

// Your controller and middleware
const CategoryProductController = require("../controller/categoryProduct.controller");
const FileUploader = require("../helper/fileUpload");

const fileUpload = new FileUploader({
  folderName: "uploads",
  supportedFiles: ["image/png", "image/jpg", "image/jpeg", "application/pdf", "text/csv"],
  fieldSize: 1024 * 1024 * 5,
});



router.post(
  "/category",
  fileUpload.upload().single("uploads"),
  CategoryProductController.createCategory
);
module.exports = router;
