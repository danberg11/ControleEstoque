import { db } from '../database.js';

export const Product = {
  getAll: () => {
    return new Promise((resolve, reject) => {
      db.all("SELECT * FROM products", [], (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  },

  create: ({ name, price, quantity }) => {
    return new Promise((resolve, reject) => {
      db.run(
        "INSERT INTO products (name, price, quantity) VALUES (?, ?, ?)",
        [name, price, quantity],
        function (err) {
          if (err) reject(err);
          else resolve({ id: this.lastID });
        }
      );
    });
  },

  update: (id, { name, price, quantity }) => {
    return new Promise((resolve, reject) => {
      db.run(
        `UPDATE products 
         SET name = ?, price = ?, quantity = ?
         WHERE id = ?`,
        [name, price, quantity, id],
        function (err) {
          if (err) reject(err);
          else resolve({ changes: this.changes });
        }
      );
    });
  },

  delete: id => {
    return new Promise((resolve, reject) => {
      db.run("DELETE FROM products WHERE id = ?", [id], function (err) {
        if (err) reject(err);
        else resolve({ changes: this.changes });
      });
    });
  }
};
