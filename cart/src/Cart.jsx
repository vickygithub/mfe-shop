// The CSS is imported here (not in main.jsx), so it travels with the component
// when the host loads Cart from this app.
import "./index.css";

// Static data for now. Later this will come from the Products app.
const items = [{ id: 2, name: "Headphones", price: 2000, qty: 1 }];

const Cart = () => {
    const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);

    return (
        <section>
            <h2 className="mb-4 text-2xl font-bold">Your cart</h2>
            {items.map((item) => (
                <div key={item.id} className="py-2 text-slate-600">
                    {item.name} × {item.qty}
                </div>
            ))}
            <div className="my-3 border-t-2 border-slate-300 pt-3 font-bold">
                Total: ₹{total.toLocaleString("en-IN")}
            </div>
            <button className="w-full rounded-xl bg-cart py-3 text-white hover:bg-cart-dark">
                Checkout
            </button>
        </section>
    );
};

export default Cart;
