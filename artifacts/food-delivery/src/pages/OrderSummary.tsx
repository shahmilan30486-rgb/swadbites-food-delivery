import { useState } from "react";
import { Link } from "wouter";
import { Minus, Plus, Trash2, MapPin, ChevronDown, ShoppingBag, ArrowLeft, CheckCircle, Clock, Tag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { LOCATIONS } from "@/data/menuData";

const DELIVERY_FEE = 40;
const TAX_RATE = 0.05;

export default function OrderSummary() {
  const { items, updateQuantity, removeFromCart, clearCart, totalPrice, location, setLocation } = useCart();
  const [showLocations, setShowLocations] = useState(false);
  const [placed, setPlaced] = useState(false);
  const [placing, setPlacing] = useState(false);

  const tax = Math.round(totalPrice * TAX_RATE);
  const grandTotal = totalPrice + DELIVERY_FEE + tax;

  const handlePlaceOrder = () => {
    setPlacing(true);
    setTimeout(() => {
      setPlacing(false);
      setPlaced(true);
      clearCart();
    }, 1800);
  };

  if (placed) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="text-center max-w-sm">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-14 h-14 text-green-500" />
          </div>
          <h2 className="text-3xl font-extrabold text-foreground mb-2">Order Placed!</h2>
          <p className="text-muted-foreground mb-1">Your food is being prepared.</p>
          <p className="text-muted-foreground text-sm mb-2">
            Delivering to <span className="font-semibold text-foreground">{location}</span>
          </p>
          <div className="bg-primary/10 rounded-2xl p-4 mb-8 flex items-center justify-center gap-2 text-primary font-semibold">
            <Clock className="w-5 h-5" />
            Estimated arrival: 25–35 minutes
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-primary text-white font-bold px-8 py-3.5 rounded-2xl hover:bg-primary/90 transition-all shadow-md"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="text-center max-w-sm">
          <div className="text-7xl mb-4">🛒</div>
          <h2 className="text-2xl font-bold text-foreground mb-2">Your cart is empty</h2>
          <p className="text-muted-foreground mb-6">Add some delicious dishes to get started!</p>
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 bg-primary text-white font-bold px-8 py-3.5 rounded-2xl hover:bg-primary/90 transition-all shadow-md"
          >
            <ShoppingBag className="w-5 h-5" />
            Browse Menu
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <Link href="/menu" className="p-2 rounded-xl hover:bg-secondary transition-colors">
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </Link>
          <div>
            <h1 className="text-2xl font-extrabold text-foreground">Order Summary</h1>
            <p className="text-muted-foreground text-sm">{items.length} item{items.length !== 1 ? "s" : ""} in your cart</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Cart items */}
          <div className="lg:col-span-2 space-y-4">
            {/* Delivery location */}
            <div className="bg-white rounded-2xl border border-border p-4">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">Delivering to</p>
              <div className="relative">
                <button
                  onClick={() => setShowLocations(!showLocations)}
                  className="w-full flex items-center gap-2 p-3 bg-accent rounded-xl hover:bg-accent/70 transition-colors text-left"
                >
                  <MapPin className="w-5 h-5 text-primary shrink-0" />
                  <span className="font-medium text-foreground flex-1 text-sm">{location}</span>
                  <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${showLocations ? "rotate-180" : ""}`} />
                </button>
                {showLocations && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-lg border border-border py-1 z-20">
                    {LOCATIONS.map((loc) => (
                      <button
                        key={loc}
                        onClick={() => { setLocation(loc); setShowLocations(false); }}
                        className={`w-full text-left px-4 py-2.5 text-sm hover:bg-accent transition-colors flex items-center gap-2 ${loc === location ? "text-primary font-semibold" : "text-foreground"}`}
                      >
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        {loc}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Items list */}
            <div className="bg-white rounded-2xl border border-border overflow-hidden">
              <div className="p-4 border-b border-border flex items-center justify-between">
                <p className="font-semibold text-foreground">Your Items</p>
                <button
                  onClick={clearCart}
                  className="text-xs text-muted-foreground hover:text-destructive transition-colors flex items-center gap-1"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Clear all
                </button>
              </div>
              <div className="divide-y divide-border">
                {items.map((item) => (
                  <div key={item.id} className="p-4 flex items-center gap-4">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-amber-50 to-orange-100 flex items-center justify-center text-3xl shrink-0">
                      {item.emoji}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-foreground text-sm truncate">{item.name}</p>
                      <p className="text-xs text-muted-foreground">{item.category}</p>
                      <p className="text-primary font-bold text-sm mt-0.5">₹{item.price} × {item.quantity} = ₹{item.price * item.quantity}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 rounded-lg border border-border flex items-center justify-center hover:bg-accent transition-colors"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-6 text-center font-bold text-sm">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 rounded-lg bg-primary text-white flex items-center justify-center hover:bg-primary/90 transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="w-8 h-8 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 flex items-center justify-center transition-all ml-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-4 border-t border-border">
                <Link href="/menu" className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border border-dashed border-primary/40 text-primary text-sm font-semibold hover:bg-primary/5 transition-colors">
                  <ShoppingBag className="w-4 h-4" />
                  Add more items
                </Link>
              </div>
            </div>
          </div>

          {/* Bill summary */}
          <div className="space-y-4">
            {/* Offer badge */}
            <div className="bg-green-50 border border-green-200 rounded-2xl p-3 flex items-center gap-2 text-green-700 text-sm font-medium">
              <Tag className="w-4 h-4 shrink-0" />
              Free delivery on orders above ₹300
            </div>

            <div className="bg-white rounded-2xl border border-border p-5 sticky top-20">
              <h3 className="font-bold text-foreground text-base mb-4">Bill Summary</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>Item Total</span>
                  <span>₹{totalPrice}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Delivery Fee</span>
                  <span className={totalPrice >= 300 ? "line-through" : ""}>₹{DELIVERY_FEE}</span>
                  {totalPrice >= 300 && <span className="text-green-600 font-semibold ml-1">FREE</span>}
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>GST (5%)</span>
                  <span>₹{tax}</span>
                </div>
                <div className="h-px bg-border my-1" />
                <div className="flex justify-between text-foreground font-bold text-base">
                  <span>Grand Total</span>
                  <span className="text-primary">₹{totalPrice >= 300 ? totalPrice + tax : grandTotal}</span>
                </div>
              </div>

              <button
                onClick={handlePlaceOrder}
                disabled={placing}
                className={`mt-6 w-full py-3.5 rounded-2xl font-bold text-base transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 ${
                  placing
                    ? "bg-primary/70 text-white cursor-not-allowed"
                    : "bg-primary text-white hover:bg-primary/90 active:scale-95"
                }`}
              >
                {placing ? (
                  <>
                    <span className="animate-spin border-2 border-white/30 border-t-white rounded-full w-4 h-4" />
                    Placing Order...
                  </>
                ) : (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    Place Order · ₹{totalPrice >= 300 ? totalPrice + tax : grandTotal}
                  </>
                )}
              </button>

              <p className="text-center text-xs text-muted-foreground mt-3">
                By placing the order you agree to our terms.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Backdrop */}
      {showLocations && <div className="fixed inset-0 z-10" onClick={() => setShowLocations(false)} />}
    </div>
  );
}
