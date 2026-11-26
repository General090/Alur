
import { useState } from "react";
import AnnouncementBar from "./components/AnnouncementBar";
import Navbar from "./components/Navbar";
import ProductSection from "./components/ProductSection";
import { products } from "./data/products";

export default function App() {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const addToCart = (product) => {
    setCart((current) => [...current, product]);
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price,
    0
  );

  return (
    <div className="min-h-screen bg-white text-black">
      <AnnouncementBar />

      <Navbar
        cartCount={cart.length}
        onCartClick={() => setCartOpen(true)}
      />

      <section className="relative flex min-h-[600px] items-center bg-black px-6 text-white md:min-h-[750px]">
        <div className="mx-auto w-full max-w-[1400px]">
          <p className="mb-5 text-xs uppercase tracking-[0.4em] text-gray-300">
            The Official Collection
          </p>

          <h1 className="max-w-3xl text-5xl font-black uppercase leading-[1.05] md:text-8xl">
            Wear Your
            <br />
            Own Story.
          </h1>

          <a
            href="#collections"
            className="mt-10 inline-block border border-white px-10 py-4 text-xs font-bold uppercase tracking-widest transition hover:bg-white hover:text-black"
          >
            Explore Collection
          </a>
        </div>
      </section>

      <section id="collections" className="px-5 py-16 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-gray-500">
          Discover Something New
        </p>

        <h2 className="mt-4 text-3xl font-black uppercase md:text-5xl">
          Latest Collection
        </h2>
      </section>

      <ProductSection
        title="Shop Merch"
        products={products}
        onAddToCart={addToCart}
      />

      {cartOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end bg-black/50">
          <div className="h-full w-full max-w-md overflow-y-auto bg-white p-6">
            <div className="flex justify-between border-b pb-5">
              <h2 className="text-xl font-black uppercase">
                Your Cart ({cart.length})
              </h2>

              <button onClick={() => setCartOpen(false)}>
                CLOSE ✕
              </button>
            </div>

            {cart.length === 0 ? (
              <p className="py-16 text-center text-gray-500">
                Your cart is empty.
              </p>
            ) : (
              <div className="py-6">
                {cart.map((item, index) => (
                  <div
                    key={`${item.id}-${index}`}
                    className="flex justify-between border-b py-4"
                  >
                    <span>{item.name}</span>
                    <span>${item.price.toFixed(2)}</span>
                  </div>
                ))}

                <div className="mt-8 flex justify-between font-bold">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
            )}

            <button
              onClick={() => setCartOpen(false)}
              className="mt-8 w-full bg-black py-4 text-sm font-bold uppercase text-white"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      )}
    </div>
  );
}