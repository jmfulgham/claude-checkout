import CheckoutForm from "@/app/checkout/checkoutForm/CheckoutForm";
import OrderDetails from "@/app/checkout/orderDetails/OrderDetails";

const CheckoutPage = () => {
    return (
        <div className="min-h-screen bg-gray-50 py-8 px-4">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <CheckoutForm/>
                    <OrderDetails />
                </div>

            </div>
        </div>
    )
}


export default CheckoutPage;
