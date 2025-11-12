import ProductRepository from '../repositories/ProductRepository.js';

class ProductService {
  async getAllProducts(params) {
    return await ProductRepository.getAllProducts(params);
  }

  async getProductById(pid) {
    return await ProductRepository.getProductById(pid);
  }

  async createProduct(product) {
    return await ProductRepository.createProduct(product);
  }

  async updateProduct(pid, productUpdate) {
    return await ProductRepository.updateProduct(pid, productUpdate);
  }

  async deleteProduct(pid) {
    return await ProductRepository.deleteProduct(pid);
  }

  async checkStock(pid, quantity) {
    const product = await ProductRepository.getProductById(pid);
    return product.stock >= quantity;
  }

  async reduceStock(pid, quantity) {
    const product = await ProductRepository.getProductById(pid);
    const newStock = product.stock - quantity;
    if (newStock < 0) {
      throw new Error('Insufficient stock');
    }
    return await ProductRepository.updateStock(pid, newStock);
  }
}

export default new ProductService();
