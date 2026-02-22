// / Libraries
import createHttpError from 'http-errors';
import mongoose from 'mongoose';
// / Model
import { Product } from '../db/models/product.js';

// / GET
export const getProducts = async (req, res) => {
  const product = await Product.find();

  res.status(200).json(product);
};
// / GET
export const getProductById = async (req, res) => {
  const { productId } = req.params;

  if (!mongoose.Types.ObjectId.isValid(productId)) {
    throw createHttpError(404, 'Invalid product ID');
  }

  const product = await Product.findById(productId);

  if (!product) {
    throw createHttpError(404, 'Product not found');
  }

  res.status(200).json(product);
};

// / POST
export const createProduct = async (req, res) => {
  const product = await Product.create(req.body);

  res.status(201).json(product);
};

// / DELETE
export const deleteProduct = async (req, res) => {
  const { productId } = req.params;

  if (!mongoose.Types.ObjectId.isValid(productId)) {
    throw createHttpError(404, 'Invalid product ID');
  }

  const product = await Product.findOneAndDelete({
    _id: productId,
  });

  if (!product) {
    throw createHttpError(404, 'Product not found');
  }

  res.status(200).json(product);
};

// / PATCH
export const updateProduct = async (req, res) => {
  const { productId } = req.params;

  if (!mongoose.Types.ObjectId.isValid(productId)) {
    throw createHttpError(404, 'Invalid product ID');
  }

  const product = await Product.findOneAndUpdate({ _id: productId }, req.body, {
    new: true,
  });

  if (!product) {
    throw createHttpError(404, 'Product not found');
  }

  res.status(200).json(product);
};
