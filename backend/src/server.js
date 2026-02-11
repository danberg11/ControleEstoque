import express from 'express';
import cors from 'cors';
import productRoutes from './routes/productRoutes.js';
import './database.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/products', productRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});

