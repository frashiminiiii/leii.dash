import React, { useState } from "react";
import { XCircle } from "lucide-react";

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

const ProductCard = ({ product, onAddToCart, onRemoveProduct }) => {
  const [isShrinking, setIsShrinking] = useState(false);
  const color = product.themeColor || LEGO_COLORS[0];

  const handleAdd = () => {
    setIsShrinking(true);
    setTimeout(() => {
      onAddToCart(product);
      setIsShrinking(false);
    }, 300);
  };

  return (
    <div className="relative group">
      <div className="flex gap-4 -mb-2 ml-4 opacity-40">
        <div
          className={`w-5 h-5 rounded-full ${color.bg} border-2 ${color.border}`}
        />
        <div
          className={`w-5 h-5 rounded-full ${color.bg} border-2 ${color.border}`}
        />
      </div>
      <div
        className={`${color.bg} border-4 ${color.border} rounded-xl overflow-hidden ${color.shadow} transition-all`}
      >
        <button
          onClick={() => onRemoveProduct(product.id)}
          className="absolute top-4 right-2 z-10 bg-black/50 text-white p-1 rounded-full hover:bg-red-600 transition-colors"
        >
          <XCircle size={16} />
        </button>
        <div className="h-40 bg-white m-2 rounded-lg overflow-hidden border-2 border-black/10 flex items-center justify-center">
          <img
            src={product.image || "https://via.placeholder.com/150?text=LEGO"}
            alt={product.name}
            className={`w-full h-full object-contain p-2 transition-all duration-300 ${isShrinking ? "scale-0 rotate-12 opacity-0" : "scale-100"}`}
            onError={(e) => {
              e.target.src = "https://via.placeholder.com/400x400?text=BRICK";
            }}
          />
        </div>
        <div className="p-4 pt-1 text-center">
          <h3 className="text-white font-black uppercase text-[10px] leading-tight h-8 flex items-center justify-center overflow-hidden">
            {product.name}
          </h3>
          <p className={`${color.text} font-black text-lg`}>
            ₱{parseFloat(product.price).toLocaleString()}
          </p>
          <button
            onClick={handleAdd}
            className="w-full mt-2 bg-white/20 hover:bg-white/30 text-white font-black py-1.5 rounded-lg border-b-2 border-black/20 active:border-b-0 active:translate-y-1 transition-all text-[10px] uppercase tracking-tighter"
          >
            Add to Box
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
