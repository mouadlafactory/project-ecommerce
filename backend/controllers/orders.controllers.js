import Order from "../models/orders.js";

export const createOrder = async (req, res) => {
  try {
    const { full_name, email, phone, address, city, product_id } = req.body;

    if (!full_name || !email || !phone || !address || !city || !product_id) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const order = await Order.create({
      full_name,
      email,
      phone,
      address,
      city,
      product_id,
    });

    res.status(201).json({ message: "Order created successfully", order, orderId: order._id });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to create order", error: error.message });
  }
};

export const getOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate("product_id", "name price");
    res.json({ message: "Orders fetched successfully", orders });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to get orders", error: error.message });
  }
};

export const deleteOrder = async (req, res) => {
  try {
    const orderId = req.params.orderId;
    await Order.findByIdAndDelete(orderId);
    res.json({ message: "Order deleted successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to delete order", error: error.message });
  }
};
