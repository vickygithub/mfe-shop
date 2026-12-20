// The CSS is imported here (not in main.jsx), so it travels with the component
// when the host loads ProductList from this app.
import "./index.css";

const products = [
    { id: 1, name: "Laptop", price: 60000, icon: "💻" },
    { id: 2, name: "Headphones", price: 2000, icon: "🎧" },
];

const ProductList = () => {
    const handleAdd = (product) => {
        // Not connected to the cart yet. This is where we will share data later.
        console.log("Add to cart clicked:", product);
    };

    return (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-4">
            {products.map((product) => (
                <article
                    key={product.id}
                    className="rounded-2xl border-2 border-slate-300 bg-white p-4"
                >
                    <div className="grid h-24 place-items-center rounded-xl bg-slate-200 text-5xl">
                        {product.icon}
                    </div>
                    <h3 className="mb-1 mt-3 text-lg font-bold">{product.name}</h3>
                    <p className="mb-3 text-slate-600">₹{product.price.toLocaleString("en-IN")}</p>
                    <button
                        className="w-full rounded-lg bg-products py-2.5 text-white hover:bg-products-dark"
                        onClick={() => handleAdd(product)}
                    >
                        Add to cart
                    </button>
                </article>
            ))}
        </div>
    );
};

export default ProductList;
