export interface CheckoutFormObject {
    email: string,
    phone: string,
    billingAddress: {
        street: string,
        city: string,
        state: string,
        zip: string,
        country: string
    },
    shippingAddress: {
        street: string,
        city: string,
        state: string,
        zip: string,
        country: string
    },
    sameAsShipping: false,
    cardNumber: string,
    cardName: string,
    expiryDate: string,
    cvv: string
}

export interface OrderItem {
    id: string;
    name: string;
    price: number;
    quantity: number;
    image: string;
}
