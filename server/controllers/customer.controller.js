import Customer from "../models/Customer.model.js";

export const addCustomer = async (req, res) => {
  try {
    const { name, phone, address } = req.body;

    const customer = await Customer.create({ name, phone, address });

    res.status(200).json({
      message: "Customer Added Successfully",
      data: customer,
    });
  } catch (err) {
    res.status(500).json({ message: "Server Error", error: err });
  }
};

export const getCustomers = async (req, res) => {
  try {
    const customers = await Customer.find().sort({ createdAt: -1 });
    res.status(200).json(customers);
  } catch (err) {
    res.status(500).json({ message: "Server Error", error: err });
  }
};
