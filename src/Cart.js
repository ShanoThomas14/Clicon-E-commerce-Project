import React from 'react';
import './Cart.css';
import { Minus, Plus, X, ArrowRight, Home } from 'lucide-react';

const Cart = ({ cart, updateQuantity, removeFromCart, getTotalPrice, onBackToHome }) => {
  
  const subTotal = parseFloat(getTotalPrice());
  const shipping = "Free";
  const discount = 0; 
  const tax = (subTotal * 0.18).toFixed(2); 
  const total = (subTotal - discount + parseFloat(tax)).toFixed(2);

  //  EMPTY CART STATE
  if (cart.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-4 bg-gray-50">
        <div className="bg-white p-6 rounded-full mb-4 shadow-sm">
            <div className="text-[#FA8232]">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="9" cy="21" r="1"></circle>
                    <circle cx="20" cy="21" r="1"></circle>
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                </svg>
            </div>
        </div>
        <h2 className="text-2xl font-bold mb-2 text-gray-900">Your cart is empty</h2>
        <p className="text-gray-500 mb-8 max-w-md">Looks like you haven't added anything to your cart yet. Go ahead and explore our top categories.</p>
        <button 
            onClick={onBackToHome}
            className="bg-[#FA8232] text-white px-8 py-3 rounded-sm font-bold hover:bg-[#E07122] transition-colors uppercase tracking-wide text-sm"
        >
            Return to Shop
        </button>
      </div>
    );
  }

  // ACTIVE CART PAGE
  return (
    <div className="bg-gray-50 min-h-screen pb-20">
        <div className="bg-gray-100 py-4 mb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-10 flex items-center gap-2 text-sm text-gray-500">
                <span className="flex items-center gap-1"><Home size={14} /> Home</span>
                <span>&gt;</span>
                <span className="text-[#2DA5F3]">Shopping Cart</span>
            </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* LEFT COLUMN: Cart Items Table */}
                <div className="lg:col-span-2 bg-white border border-gray-200 rounded-sm mt-7">
                    <div className="p-6">
                        <h1 className="text-xl font-semibold mb-6 text-gray-900">Shopping Cart</h1>
                        
                        {/* Table Header */}
                        <div className="bg-gray-100 p-3 grid grid-cols-12 gap-4 text-xs font-medium text-gray-500 uppercase rounded-sm mb-4">
                            <div className="col-span-5">Products</div>
                            <div className="col-span-2">Price</div>
                            <div className="col-span-3">Quantity</div>
                            <div className="col-span-2">Sub-total</div>
                        </div>

                        {/* Cart Items */}
                        <div className="space-y-4">
                            {cart.map((item) => {
                            
                                const discountPercentage = item.discountPercentage || 0;
                                const originalPrice = discountPercentage > 0 
                                    ? (item.price / (1 - discountPercentage / 100)).toFixed(2) 
                                    : null;

                                return (
                                    <div key={item.id} className="grid grid-cols-12 gap-4 items-center py-4 border-b border-gray-100 last:border-0">
                                        {/* Product Info */}
                                        <div className="col-span-5 flex gap-4 items-center">
                                            <button 
                                                onClick={() => removeFromCart(item.id)}
                                                className="text-[#929FA5] hover:text-red-500 hover:border-red-500 border border-[#929FA5] rounded-full p-0.5 w-6 h-6 flex items-center justify-center flex-shrink-0 transition-colors"
                                            >
                                                <X size={14} />
                                            </button>
                                            <img src={item.thumbnail} alt={item.title} className="w-16 h-16 object-contain border border-gray-200 rounded-sm bg-gray-50" />
                                            <span className="text-sm text-gray-700 line-clamp-2 font-medium">{item.title}</span>
                                        </div>

                                        {/* Price */}
                                        <div className="col-span-2 text-sm font-medium flex flex-col sm:flex-row sm:items-center gap-2">
                                            {originalPrice && (
                                                <span className="text-gray-400 line-through text-xs sm:text-sm">
                                                    ${originalPrice}
                                                </span>
                                            )}
                                            <span className="text-gray-700">
                                                ${item.price.toFixed(2)}
                                            </span>
                                        </div>

                                        {/* Quantity */}
                                        <div className="col-span-3">
                                            <div className="flex items-center border border-gray-300 rounded-sm w-32 bg-white">
                                                <button 
                                                    onClick={() => updateQuantity(item.id, -1)}
                                                    className="px-3 py-2 hover:bg-gray-50 text-gray-600 border-r border-gray-300"
                                                >
                                                    <Minus size={14} />
                                                </button>
                                                <span className="flex-1 text-center text-sm font-medium text-gray-900">{item.quantity < 10 ? `0${item.quantity}` : item.quantity}</span>
                                                <button 
                                                    onClick={() => updateQuantity(item.id, 1)}
                                                    className="px-3 py-2 hover:bg-gray-50 text-gray-600 border-l border-gray-300"
                                                >
                                                    <Plus size={14} />
                                                </button>
                                            </div>
                                        </div>

                                        {/* Subtotal */}
                                        <div className="col-span-2 text-sm font-medium text-gray-900">
                                            ${(item.price * item.quantity).toFixed(2)}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="p-6 border-t border-gray-200 flex justify-between flex-wrap gap-4">
                        <button 
                            onClick={onBackToHome}
                            className="px-6 py-3 border-2 border-[#2DA5F3] text-[#2DA5F3] font-bold text-sm rounded-sm hover:bg-blue-50 transition-colors uppercase tracking-wide flex items-center gap-2"
                        >
                            <ArrowRight className="rotate-180" size={16} /> Return to Shop
                        </button>
                        <button className="px-6 py-3 border-2 border-[#2DA5F3] text-[#2DA5F3] font-bold text-sm rounded-sm hover:bg-blue-50 transition-colors uppercase tracking-wide">
                            Update Cart
                        </button>
                    </div>
                </div>

                {/* RIGHT COLUMN: */}
                <div className="lg:col-span-1">
                    <div className="bg-white border border-gray-200 rounded-sm p-6 mt-7">
                        <h2 className="text-lg font-semibold mb-6 text-gray-900">Card Totals</h2>
                        
                        <div className="space-y-4 text-sm mb-6">
                            <div className="flex justify-between text-gray-600">
                                <span>Sub-total</span>
                                <span className="font-medium text-gray-900">${subTotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Shipping</span>
                                <span className="font-medium text-gray-900">{shipping}</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Discount</span>
                                <span className="font-medium text-gray-900">${discount}</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Tax</span>
                                <span className="font-medium text-gray-900">${tax}</span>
                            </div>
                        </div>

                        <div className="border-t border-gray-200 pt-4 mb-6">
                            <div className="flex justify-between text-base font-semibold text-gray-900">
                                <span>Total</span>
                                <span className="text-lg">${total} USD</span>
                            </div>
                        </div>

                        <button className="w-full bg-[#FA8232] text-white py-3.5 rounded-sm font-bold hover:bg-[#E07122] transition-colors uppercase tracking-wide flex items-center justify-center gap-2">
                            Proceed to Checkout <ArrowRight size={20} />
                        </button>
                    </div>
                </div>

            </div>
        </div>
    </div>
  );
};

export default Cart;