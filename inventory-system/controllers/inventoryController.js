const Inventory = require("../models/Inventory");

// VALIDATE
const validateQty = (quantity) => {
    return quantity && quantity > 0;
};

// GET ALL
exports.getAll = async (req, res) => {
    const data = await Inventory.find().populate("product");
    res.json(data);
};

// GET BY ID
exports.getById = async (req, res) => {
    const data = await Inventory.findById(req.params.id).populate("product");

    if (!data)
        return res.status(404).json({ message: "Not found" });

    res.json(data);
};

// ADD STOCK
exports.addStock = async (req, res) => {
    const { product, quantity } = req.body;

    if (!validateQty(quantity))
        return res.status(400).json({ message: "Invalid quantity" });

    const inv = await Inventory.findOneAndUpdate(
        { product },
        { $inc: { stock: quantity } },
        { new: true }
    );

    if (!inv)
        return res.status(404).json({ message: "Inventory not found" });

    res.json(inv);
};

// REMOVE STOCK
exports.removeStock = async (req, res) => {
    const { product, quantity } = req.body;

    if (!validateQty(quantity))
        return res.status(400).json({ message: "Invalid quantity" });

    const inv = await Inventory.findOneAndUpdate(
        { product, stock: { $gte: quantity } },
        { $inc: { stock: -quantity } },
        { new: true }
    );

    if (!inv)
        return res.status(400).json({ message: "Not enough stock" });

    res.json(inv);
};

// RESERVATION
exports.reservation = async (req, res) => {
    const { product, quantity } = req.body;

    if (!validateQty(quantity))
        return res.status(400).json({ message: "Invalid quantity" });

    const inv = await Inventory.findOneAndUpdate(
        { product, stock: { $gte: quantity } },
        {
            $inc: {
                stock: -quantity,
                reserved: quantity
            }
        },
        { new: true }
    );

    if (!inv)
        return res.status(400).json({ message: "Not enough stock" });

    res.json(inv);
};

// SOLD
exports.sold = async (req, res) => {
    const { product, quantity } = req.body;

    if (!validateQty(quantity))
        return res.status(400).json({ message: "Invalid quantity" });

    const inv = await Inventory.findOneAndUpdate(
        { product, reserved: { $gte: quantity } },
        {
            $inc: {
                reserved: -quantity,
                soldCount: quantity
            }
        },
        { new: true }
    );

    if (!inv)
        return res.status(400).json({ message: "Not enough reserved" });

    res.json(inv);
};