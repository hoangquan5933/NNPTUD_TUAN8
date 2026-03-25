const Product = require("../models/Product");
const Inventory = require("../models/Inventory");

exports.createProduct = async (req, res) => {
    try {
        const { name, price } = req.body;

        if (!name)
            return res.status(400).json({ message: "Name is required" });

        // tạo product
        const product = await Product.create({ name, price });

        // tạo inventory tương ứng
        await Inventory.create({
            product: product._id
        });

        res.json({
            success: true,
            data: product
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};