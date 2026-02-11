import { Product } from '../models/Product.js';

export const getProducts = (req, res) => {
  Product.getAll((err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
};

export const createProduct = (req, res) => {
  Product.create(req.body, function (err) {
    if (err) return res.status(500).json(err);

    res.status(201).json({
      id: this.lastID,
      ...req.body
    });
  });
};

export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await Product.update(id, req.body);

    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


export const deleteProduct = (req, res) => {
  Product.delete(req.params.id, err => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Produto removido' });
  });
};
