import { useState } from "react";
import { Plus, Minus, Star, Clock, Leaf } from "lucide-react";
import { MenuItem } from "@/data/menuData";
import { useCart } from "@/context/CartContext";

export default function MenuCard({ item }: { item: MenuItem }) {
  const { items, addToCart, updateQuantity } = useCart();
  const [adding, setAdding] = useState(false);
  const cartItem = items.find((i) => i.id === item.id);
  const qty = cartItem?.quantity ?? 0;

  const handleAdd = () => {
    setAdding(true);
    addToCart(item);
    setTimeout(() => setAdding(false), 300);
  };

  return (
    <div className="bg-white rounded-2xl border border-border shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden flex flex-col group">
      {/* Image placeholder with emoji */}
      <div className="relative bg-gradient-to-br from-amber-50 to-orange-100 flex items-center justify-center h-40 text-7xl select-none">
        <span className="group-hover:scale-110 transition-transform duration-300">{item.emoji}</span>
        {item.popular && (
          <span className="absolute top-3 left-3 bg-primary text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-sm">
            Popular
          </span>
        )}
        <span className={`absolute top-3 right-3 text-xs font-semibold px-2 py-1 rounded-full flex items-center gap-1 ${item.isVeg ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
          <Leaf className="w-3 h-3" />
          {item.isVeg ? "Veg" : "Non-veg"}
        </span>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-bold text-foreground text-base leading-tight">{item.name}</h3>
          <span className="font-bold text-primary text-base shrink-0">₹{item.price}</span>
        </div>

        <p className="text-xs text-muted-foreground leading-relaxed mb-3 flex-1 line-clamp-2">{item.description}</p>

        <div className="flex items-center gap-3 mb-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            <span className="font-medium text-foreground">{item.rating}</span>
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {item.prepTime}
          </span>
        </div>

        {/* Cart controls */}
        {qty === 0 ? (
          <button
            onClick={handleAdd}
            className={`w-full py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-1.5 ${adding ? "bg-primary/80 scale-95" : "bg-primary hover:bg-primary/90"} text-white shadow-sm hover:shadow-md`}
          >
            <Plus className="w-4 h-4" />
            Add to Cart
          </button>
        ) : (
          <div className="flex items-center justify-between bg-primary/10 rounded-xl p-1">
            <button
              onClick={() => updateQuantity(item.id, qty - 1)}
              className="w-9 h-9 rounded-lg bg-white shadow-sm flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="font-bold text-primary text-base">{qty}</span>
            <button
              onClick={() => updateQuantity(item.id, qty + 1)}
              className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center text-white hover:bg-primary/90 transition-all"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
