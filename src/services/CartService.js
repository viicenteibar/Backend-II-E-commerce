import CartRepository from '../repositories/CartRepository.js';
import ProductService from './ProductService.js';

class CartService {
  async getAllCarts() {
    return await CartRepository.getAllCarts();
  }

  async getProductsFromCartById(cid) {
    return await CartRepository.getProductsFromCartById(cid);
  }

  async createCart() {
    return await CartRepository.createCart();
  }

  async addProductById(cid, pid) {
    // Check if product exists and has stock
    const product = await ProductService.getProductById(pid);
    if (product.stock <= 0) {
      throw new Error('Product out of stock');
    }

    return await CartRepository.addProductById(cid, pid);
  }

  async deleteProductById(cid, pid) {
    return await CartRepository.deleteProductById(cid, pid);
  }

  async updateAllProducts(cid, products) {
    // Validate all products exist and have stock
    for (let item of products) {
      const product = await ProductService.getProductById(item.product);
      if (product.stock < item.quantity) {
        throw new Error(`Insufficient stock for product ${item.product}`);
      }
    }

    return await CartRepository.updateAllProducts(cid, products);
  }

  async updateProductById(cid, pid, quantity) {
    // Check stock availability
    const hasStock = await ProductService.checkStock(pid, quantity);
    if (!hasStock) {
      throw new Error('Insufficient stock');
    }

    return await CartRepository.updateProductById(cid, pid, quantity);
  }

  async deleteAllProducts(cid) {
    return await CartRepository.deleteAllProducts(cid);
  }

  async clearCart(cid) {
    return await CartRepository.clearCart(cid);
  }

  async calculateTotal(cart) {
    let total = 0;
    for (let item of cart.products) {
      total += item.product.price * item.quantity;
    }
    return total;
  }
}

export default new CartService();
