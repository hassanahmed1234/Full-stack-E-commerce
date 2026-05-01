const Order = require("../models/order");

exports.createOrder = async (req, res) => {
  const { items } = req.body;

  const totalPrice = items.reduce(
    (acc, item) => acc + item.price * (item.quantity || 1),
    0
  );

  const order = await Order.create({
    items,
    totalPrice
  });

  res.json(order);
};