import { useState } from "react";
import { Link, useLocation } from "wouter";
import { ShoppingCart, MapPin, ChevronDown, UtensilsCrossed, Menu, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { LOCATIONS } from "@/data/menuData";

export default function Navbar() {
  const { totalItems, location, setLocation } = useCart();
  const [showLocations, setShowLocations] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [currentPath] = useLocation();

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
              <UtensilsCrossed className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-foreground">
              Swad<span className="text-primary">Bites</span>
            </span>
          </Link>

          {/* Location picker */}
          <div className="hidden md:block relative">
            <button
              onClick={() => setShowLocations(!showLocations)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-accent transition-colors text-sm"
            >
              <MapPin className="w-4 h-4 text-primary" />
              <span className="text-foreground font-medium max-w-[160px] truncate">{location}</span>
              <ChevronDown className={`w-3.5 h-3.5 text-muted-foreground transition-transform ${showLocations ? "rotate-180" : ""}`} />
            </button>
            {showLocations && (
              <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-lg border border-border py-1 z-50">
                {LOCATIONS.map((loc) => (
                  <button
                    key={loc}
                    onClick={() => { setLocation(loc); setShowLocations(false); }}
                    className={`w-full text-left px-4 py-2.5 text-sm hover:bg-accent transition-colors flex items-center gap-2 ${loc === location ? "text-primary font-medium" : "text-foreground"}`}
                  >
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    {loc}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/" className={`text-sm font-medium transition-colors ${currentPath === "/" ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}>
              Home
            </Link>
            <Link href="/menu" className={`text-sm font-medium transition-colors ${currentPath === "/menu" ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}>
              Menu
            </Link>
            <Link href="/order" className="relative flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-primary/90 transition-all shadow-sm hover:shadow-md">
              <ShoppingCart className="w-4 h-4" />
              Cart
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 w-5 h-5 bg-foreground text-white text-xs rounded-full flex items-center justify-center font-bold">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile: Cart + Hamburger */}
          <div className="flex md:hidden items-center gap-2">
            <Link href="/order" className="relative p-2 rounded-xl bg-primary text-white">
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-foreground text-white text-xs rounded-full flex items-center justify-center font-bold">
                  {totalItems}
                </span>
              )}
            </Link>
            <button onClick={() => setShowMenu(!showMenu)} className="p-2 rounded-xl hover:bg-accent transition-colors">
              {showMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {showMenu && (
          <div className="md:hidden border-t border-border py-3 space-y-1">
            <Link href="/" onClick={() => setShowMenu(false)} className="block px-3 py-2 rounded-lg text-sm font-medium hover:bg-accent transition-colors">Home</Link>
            <Link href="/menu" onClick={() => setShowMenu(false)} className="block px-3 py-2 rounded-lg text-sm font-medium hover:bg-accent transition-colors">Menu</Link>
            <div className="px-3 py-2">
              <p className="text-xs text-muted-foreground mb-1">Delivering to</p>
              <div className="flex flex-wrap gap-1">
                {LOCATIONS.slice(0, 5).map((loc) => (
                  <button key={loc} onClick={() => { setLocation(loc); setShowMenu(false); }}
                    className={`text-xs px-2 py-1 rounded-lg border transition-colors ${loc === location ? "bg-primary text-white border-primary" : "border-border hover:bg-accent"}`}>
                    {loc.split(",")[0]}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Backdrop */}
      {showLocations && <div className="fixed inset-0 z-40" onClick={() => setShowLocations(false)} />}
    </nav>
  );
}
