// / Libraries
import { Router } from 'express';

// / Controllers
import {
  getProducts,
  getProductById,
  createProduct,
  deleteProduct,
  updateProduct,
} from '../controllers/productsController.js';

const router = Router();

// / GET
router.get('/products', getProducts);
router.get('/products/:productId', getProductById);

// / POST
router.post('/products', createProduct);

// / DELETE
router.delete('/products/:productId', deleteProduct);

// / PATCH
router.patch('/products/:productId', updateProduct);

export default router;
