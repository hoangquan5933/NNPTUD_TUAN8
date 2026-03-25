const express = require("express");
const router = express.Router();

const ctrl = require("../controllers/productController"); // 👈 QUAN TRỌNG

router.post("/", ctrl.createProduct);

module.exports = router;