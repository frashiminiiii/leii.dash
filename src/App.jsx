import React, { useState } from "react";
import LegoStuds from "./components/LegoStuds.jsx";
import ProductCard from "./components/ProductCard.jsx";
import {
  Plus,
  PackagePlus,
  Layout,
  ShoppingBag,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";

const LEGO_COLORS = [
  {
    bg: "bg-blue-600",
    border: "border-blue-800",
    shadow: "shadow-[0_6px_0_#1e40af]",
    text: "text-yellow-300",
  },
  {
    bg: "bg-red-600",
    border: "border-red-800",
    shadow: "shadow-[0_6px_0_#991b1b]",
    text: "text-white",
  },
  {
    bg: "bg-green-600",
    border: "border-green-800",
    shadow: "shadow-[0_6px_0_#166534]",
    text: "text-yellow-200",
  },
  {
    bg: "bg-yellow-500",
    border: "border-yellow-700",
    shadow: "shadow-[0_6px_0_#a16207]",
    text: "text-black",
  },
  {
    bg: "bg-orange-500",
    border: "border-orange-700",
    shadow: "shadow-[0_6px_0_#c2410c]",
    text: "text-white",
  },
];

export default function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    image: "",
  });
  const [showSuccess, setShowSuccess] = useState(false);

  const handleAddProduct = (e) => {
    e?.preventDefault?.();
    if (!newProduct.name || !newProduct.price) return;
    const randomColor =
      LEGO_COLORS[Math.floor(Math.random() * LEGO_COLORS.length)];
    setProducts([
      {
        ...newProduct,
        id: Date.now(),
        price: parseFloat(newProduct.price),
        themeColor: randomColor,
      },
      ...products,
    ]);
    setNewProduct({ name: "", price: "", image: "" });
  };

  const removeProductFromInventory = (id) => {
    setProducts(products.filter((p) => p.id !== id));
    setCart(cart.filter((item) => item.id !== id));
  };

  const addToCart = (product) => setCart([...cart, product]);
  const removeFromCart = (index) => setCart(cart.filter((_, i) => i !== index));

  const handleCheckout = () => {
    if (!cart.length) return;
    const purchasedIds = cart.map((i) => i.id);
    setProducts(products.filter((p) => !purchasedIds.includes(p.id)));
    setCart([]);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const totalPrice = cart.reduce(
    (sum, item) => sum + parseFloat(item.price),
    0,
  );

  return (
    <div className="min-h-screen bg-[#e2e8f0] font-mono selection:bg-yellow-400">
      {showSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-yellow-400 border-8 border-black rounded-3xl p-10 text-center shadow-[0_12px_0_#000] animate-bounce">
            <CheckCircle2 size={80} className="mx-auto mb-4" />
            <h2 className="text-4xl font-black uppercase italic">
              Bricks Shipped!
            </h2>
            <p className="font-bold text-black/70 mt-2">
              Inventory updated successfully.
            </p>
          </div>
        </div>
      )}

      {/* HEADER */}
      <header className="bg-[#FFD500] border-b-8 border-[#CCAA00] p-4 sticky top-0 z-30 shadow-md">
        <div className="max-w-400 mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="bg-red-600 p-2 rounded-lg border-4 border-red-800 shadow-[0_4px_0_#991b1b]">
              <Layout className="text-white" size={28} />
            </div>
            <h1 className="text-2xl font-black text-black italic uppercase tracking-tighter">
              Brick Hub
            </h1>
          </div>
          <div className="hidden md:block bg-black/5 px-4 py-1 rounded-full border border-black/10">
            <p className="text-[10px] font-bold text-black/50 uppercase italic">
              Admin System v2.0
            </p>
          </div>
        </div>
      </header>

      <div className="max-w-400 mx-auto p-6 flex flex-col lg:flex-row gap-8">
        {/* MAIN */}
        <div className="flex-1 space-y-8">
          {/* BUILD PANEL */}
          <section className="relative">
            <LegoStuds colorClass="text-red-700 opacity-30" />
            <div className="bg-red-600 border-4 border-red-800 rounded-3xl p-6 shadow-[0_8px_0_#991b1b]">
              <div className="flex flex-col md:flex-row items-end gap-4">
                <div className="flex-none pb-2">
                  <h2 className="text-white font-black text-lg italic flex items-center gap-2">
                    <PackagePlus size={20} /> BUILD ITEM
                  </h2>
                </div>
                <form
                  onSubmit={handleAddProduct}
                  className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4"
                >
                  {["Name", "Price (PHP)", "Image URL"].map((label, i) => (
                    <div key={i} className="space-y-1">
                      <label className="text-white/80 font-black text-[9px] uppercase ml-1">
                        {label}
                      </label>
                      <input
                        type="text"
                        placeholder={
                          label === "Name"
                            ? "e.g. MILLENNIUM FALCON"
                            : label === "Image URL"
                              ? "https://..."
                              : "e.g. 1500"
                        }
                        className="w-full bg-white border-2 border-black p-2.5 rounded-xl font-bold outline-none text-sm"
                        value={
                          i === 0
                            ? newProduct.name
                            : i === 1
                              ? newProduct.price
                              : newProduct.image
                        }
                        onChange={(e) => {
                          if (i === 0)
                            setNewProduct({
                              ...newProduct,
                              name: e.target.value,
                            });
                          if (i === 1)
                            setNewProduct({
                              ...newProduct,
                              price: e.target.value,
                            });
                          if (i === 2)
                            setNewProduct({
                              ...newProduct,
                              image: e.target.value,
                            });
                        }}
                        required={i !== 2}
                      />
                    </div>
                  ))}
                </form>
                <button
                  onClick={handleAddProduct}
                  className="bg-yellow-400 hover:bg-yellow-300 text-black font-black px-8 py-3 rounded-xl border-b-4 border-yellow-600 active:border-b-0 active:translate-y-1 transition-all flex items-center gap-2 whitespace-nowrap shadow-lg"
                >
                  <Plus size={20} /> BUILD
                </button>
              </div>
            </div>
          </section>

          {/* CATALOG */}
          <section>
            <div className="flex items-center gap-4 mb-6">
              <h2 className="text-2xl font-black text-black italic uppercase underline decoration-red-600 decoration-4 underline-offset-8">
                Brick Catalog
              </h2>
              <div className="h-1 flex-1 bg-black/5 rounded-full" />
            </div>

            {products.length === 0 ? (
              <div className="bg-white/50 border-4 border-black border-dashed rounded-3xl h-80 flex flex-col items-center justify-center text-black/20 text-center p-10">
                <PackagePlus size={48} className="mb-4" />
                <p className="font-black italic uppercase">
                  No bricks in storage...
                </p>
                <p className="text-xs font-bold mt-1">Start building above!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
                {products.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={addToCart}
                    onRemoveProduct={removeProductFromInventory}
                  />
                ))}
              </div>
            )}
          </section>
        </div>

        {/* CART SIDEBAR */}
        <aside className="lg:w-80 flex-none">
          <div className="sticky top-24 space-y-4">
            <div className="flex gap-4 -mb-2 ml-4 opacity-40">
              <div className="w-5 h-5 rounded-full bg-blue-700 border-2 border-blue-900" />
              <div className="w-5 h-5 rounded-full bg-blue-700 border-2 border-blue-900" />
            </div>
            <div className="bg-blue-600 border-4 border-blue-800 rounded-3xl shadow-[8px_8px_0_#1e40af] flex flex-col min-h-[70vh] overflow-hidden">
              <div className="p-6 border-b-4 border-blue-800 border-dashed flex items-center justify-between bg-blue-700">
                <h2 className="font-black text-xl flex items-center gap-2 italic text-white">
                  <ShoppingBag className="text-yellow-400" /> BOX
                </h2>
                <span className="bg-yellow-400 text-black text-[10px] px-2 py-1 rounded font-black">
                  {cart.length} ITEMS
                </span>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar bg-blue-500/10">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-white/30 py-20">
                    <ShoppingBag size={48} />
                    <p className="font-black text-xs mt-2 italic uppercase">
                      Box is empty
                    </p>
                  </div>
                ) : (
                  cart.map((item, index) => (
                    <div
                      key={`${item.id}-${index}`}
                      className="flex items-center gap-3 bg-white border-2 border-black p-2 rounded-xl animate-in fade-in zoom-in duration-200 shadow-[4px_4px_0_rgba(0,0,0,0.1)]"
                    >
                      <div className="w-10 h-10 bg-gray-100 rounded border border-black/10 flex-none overflow-hidden">
                        <img
                          src={item.image}
                          className="w-full h-full object-contain"
                          alt=""
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-black text-[9px] truncate uppercase leading-none text-black">
                          {item.name}
                        </p>
                        <p className="text-blue-600 font-black text-xs">
                          ₱{item.price.toLocaleString()}
                        </p>
                      </div>
                      <button
                        onClick={() => removeFromCart(index)}
                        className="text-black/30 hover:text-red-500 transition-colors"
                      >
                        ❌
                      </button>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-6 bg-yellow-400 rounded-b-2xl border-t-4 border-blue-800 border-dashed shadow-[inset_0_4px_0_rgba(255,255,255,0.3)]">
                  <div className="space-y-1 mb-4">
                    <p className="text-[10px] font-black text-black/50 uppercase">
                      Total Payment
                    </p>
                    <p className="text-2xl font-black text-blue-900 italic">
                      ₱{totalPrice.toLocaleString()}
                    </p>
                  </div>
                  <button
                    onClick={handleCheckout}
                    className="w-full bg-red-600 text-white font-black py-4 rounded-xl border-b-4 border-red-800 active:border-b-0 active:translate-y-1 transition-all flex items-center justify-center gap-2 uppercase italic text-sm shadow-lg"
                  >
                    Checkout <ChevronRight size={16} />
                  </button>
                </div>
              )}
            </div>
          </div>
        </aside>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.2); border-radius: 10px; }
      `,
        }}
      />
    </div>
  );
}
