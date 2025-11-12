import CartService from './CartService.js';
import ProductService from './ProductService.js';
import ticketModel from '../dao/models/ticketModel.js';
import emailService from '../utils/emailService.js';

class PurchaseService {
  async purchaseCart(cid, user) {
    const cart = await CartService.getProductsFromCartById(cid);

    if (!cart || cart.products.length === 0) {
      throw new Error('Cart is empty');
    }

    // Check stock for all products
    for (let item of cart.products) {
      const hasStock = await ProductService.checkStock(item.product._id, item.quantity);
      if (!hasStock) {
        throw new Error(`Insufficient stock for product ${item.product.title}`);
      }
    }

    // Calculate total
    const total = await CartService.calculateTotal(cart);

    // Check user role for premium pricing (if premium, 10% discount)
    let finalTotal = total;
    if (user.role === 'premium') {
      finalTotal = total * 0.9;
    }

    // Reduce stock for all products
    for (let item of cart.products) {
      await ProductService.reduceStock(item.product._id, item.quantity);
    }

    // Create ticket
    const ticket = new ticketModel({
      code: this.generateTicketCode(),
      purchase_datetime: new Date(),
      amount: finalTotal,
      purchaser: user.email,
      products: cart.products.map(item => ({
        product: item.product._id,
        quantity: item.quantity,
        price: item.product.price
      }))
    });

    await ticket.save();

    // Clear cart
    await CartService.clearCart(cid);

    // Send confirmation email
    await emailService.sendPurchaseConfirmation(user.email, ticket);

    return ticket;
  }

  generateTicketCode() {
    return 'TICKET-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9).toUpperCase();
  }

  async getTicketById(tid) {
    return await ticketModel.findById(tid).populate('products.product');
  }

  async getTicketsByPurchaser(email) {
    return await ticketModel.find({ purchaser: email }).populate('products.product');
  }
}

export default new PurchaseService();
