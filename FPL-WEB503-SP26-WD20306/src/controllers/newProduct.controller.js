import Product from "../models/product.model";

export const getAll = async (req, res) => {
  try {
    const products = await Product.find();
    if (!products)
      return res.status(404).json({ error: "Không tìm thấy sản phẩm" });
    res.json(products);
    return res.status(200).json(products);
  } catch (error) {
    return res.status(400).json({
      error: "Dữ liệu không hợp lệ",
    });
  }
};

export const getOne = async (req, res) => {
  try {
    const products = await Product.findById(req.params.id);
    if (!products)
      return res.status(404).json({ error: "Không tìm thấy sản phẩm" });
    res.json(products);
    return res.status(200).json(products);
  } catch (error) {
    return res.status(400).json({
      error: "Dữ liệu không hợp lệ",
    });
  }
};

export const createOne = async (req, res) => {
  try {
    const products = await Product.create(req.body);
    if (!products)
      return res.status(404).json({ error: "Không tìm thấy sản phẩm" });
    res.json(products);
    return res.status(200).json(products);
  } catch (error) {
    return res.status(400).json({
      error: "Dữ liệu không hợp lệ",
    });
  }
};

export const deleteOne = async (req, res) => {
  try {
    const products = await Product.findByIdAndDelete(req.params.id);
    if (!products)
      return res.status(404).json({ error: "Không tìm thấy sản phẩm" });
    res.json(products);
    return res.status(200).json(products);
  } catch (error) {
    return res.status(400).json({
      error: "Dữ liệu không hợp lệ",
    });
  }
};

export const updateOne = async (req, res) => {
  try {
    const products = await Product.findByIdAndUpdate(req.params.id, req.body);
    if (!products)
      return res.status(404).json({ error: "Không tìm thấy sản phẩm" });
    res.json(products);
    return res.status(200).json(products);
  } catch (error) {
    return res.status(400).json({
      error: "Dữ liệu không hợp lệ",
    });
  }
};
