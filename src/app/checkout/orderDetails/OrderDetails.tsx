"use client"

import {OrderDetailsProps, OrderItem} from "@/app/checkout/types";
import Image from 'next/image';

const orderItems: OrderItem[] = [
    {
        id: '1',
        name: 'Premium Wireless Headphones',
        price: 299.99,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&h=200&fit=crop'
    },
    {
        id: '2',
        name: 'Smart Watch Pro',
        price: 399.99,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&h=200&fit=crop'
    }
];
const OrderDetails = ()=> {
    const subtotal = orderItems.reduce((sum, item) => sum + item?.price * item?.quantity, 0);
    const tax = subtotal * 0.08;
    const shipping = 15.00;
    const checkoutTotal = subtotal + tax + shipping;


    return (
        <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-8">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Order Summary</h2>

                <div className="space-y-4 mb-6">
                    {orderItems.map((item) => (
                        <div key={item.id} className="flex gap-4">
                            <div className="relative h-20 w-20 flex-shrink-0 rounded-md overflow-hidden bg-gray-100">
                                <Image
                                    src={item.image}
                                    alt={item.name}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div className="flex-1">
                                <h3 className="text-sm font-medium text-gray-900">{item.name}</h3>
                                <p className="text-sm text-gray-500 mt-1">Qty: {item.quantity}</p>
                                <p className="text-sm font-semibold text-gray-900 mt-1">
                                    ${item.price.toFixed(2)}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="border-t border-gray-200 pt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Subtotal</span>
                        <span className="text-gray-900">${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Shipping</span>
                        <span className="text-gray-900">${shipping.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Tax</span>
                        <span className="text-gray-900">${tax.toFixed(2)}</span>
                    </div>
                    <div className="border-t border-gray-200 pt-2 flex justify-between">
                        <span className="text-base font-semibold text-gray-900">Total</span>
                        <span className="text-base font-semibold text-gray-900">${checkoutTotal.toFixed(2)}</span>
                    </div>
                </div>
            </div>
        </div>
)

}

export default OrderDetails;
