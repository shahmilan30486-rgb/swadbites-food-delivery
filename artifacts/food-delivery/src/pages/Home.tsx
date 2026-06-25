import { Link } from "wouter";
import { ArrowRight, Star, Clock, MapPin, ChevronRight } from "lucide-react";
import { menuItems, categories } from "@/data/menuData";
import { useCart } from "@/context/CartContext";
import MenuCard from "@/components/MenuCard";

const categoryEmojis: Record<string, string> = {
  Breakfast: "🌅",
  Lunch: "☀️",
  Dinner: "🌙",
};

const categoryDescriptions: Record<string, string> = {
  Breakfast: "Start your day right",
  Lunch: "Midday fuel for the day",
  Dinner: "End the day deliciously",
};

export default function Home() {
  const { location } = useCart();
  const popular = menuItems.filter((i) => i.popular);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-orange-500 via-primary to-amber-500 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 text-8xl">🍛</div>
          <div className="absolute top-20 right-20 text-7xl">🫕</div>
          <div className="absolute bottom-10 left-1/3 text-6xl">🍲</div>
          <div className="absolute bottom-20 right-10 text-8xl">🫔</div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-4 bg-white/20 rounded-full px-4 py-1.5 w-fit text-sm font-medium backdrop-blur-sm">
              <MapPin className="w-4 h-4" />
              Delivering to <span className="font-bold">{location.split(",")[0]}</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4">
              Authentic Indian<br />
              <span className="text-amber-200">Food, Delivered</span>
            </h1>
            <p className="text-white/80 text-lg mb-8 leading-relaxed">
              From morning Idli to midnight Biryani — experience the true flavours of India, fresh and hot at your doorstep.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/menu" className="flex items-center justify-center gap-2 bg-white text-primary font-bold px-8 py-3.5 rounded-2xl hover:bg-amber-50 transition-all shadow-lg hover:shadow-xl text-base">
                Explore Menu
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/order" className="flex items-center justify-center gap-2 bg-white/20 backdrop-blur-sm text-white font-semibold px-8 py-3.5 rounded-2xl hover:bg-white/30 transition-all border border-white/30 text-base">
                View Cart
              </Link>
            </div>
            {/* Stats */}
            <div className="flex gap-8 mt-10">
              {[
                { label: "Menu Items", value: "7+" },
                { label: "Avg Rating", value: "4.7★" },
                { label: "Delivery", value: "30 min" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="text-2xl font-extrabold">{s.value}</div>
                  <div className="text-white/70 text-sm">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">Browse Categories</h2>
            <p className="text-muted-foreground mt-1">Pick a meal time that suits you</p>
          </div>
          <Link href="/menu" className="hidden sm:flex items-center gap-1 text-primary font-semibold text-sm hover:gap-2 transition-all">
            View all <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {categories.map((cat) => {
            const count = menuItems.filter((i) => i.category === cat).length;
            return (
              <Link
                key={cat}
                href={`/menu?category=${cat}`}
                className="group relative overflow-hidden rounded-2xl p-6 border border-border bg-white hover:border-primary/30 hover:shadow-lg transition-all duration-200 flex items-center gap-4"
              >
                <div className="text-5xl group-hover:scale-110 transition-transform duration-300">{categoryEmojis[cat]}</div>
                <div className="flex-1">
                  <h3 className="font-bold text-foreground text-lg">{cat}</h3>
                  <p className="text-muted-foreground text-sm">{categoryDescriptions[cat]}</p>
                  <p className="text-primary text-xs font-semibold mt-1">{count} items</p>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
              </Link>
            );
          })}
        </div>
      </section>

      {/* Popular items */}
      <section className="bg-accent/40 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
                <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Most Loved</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">Popular Picks</h2>
            </div>
            <Link href="/menu" className="hidden sm:flex items-center gap-1 text-primary font-semibold text-sm hover:gap-2 transition-all">
              See all <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {popular.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-10">Why SwadBites?</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { emoji: "⚡", title: "Fast Delivery", desc: "Hot food at your door within 30 minutes, every time." },
            { emoji: "🌿", title: "Fresh Ingredients", desc: "Only farm-fresh produce and authentic spices sourced daily." },
            { emoji: "💳", title: "Easy Ordering", desc: "Add to cart, pick your location, and you're done. Simple." },
          ].map((f) => (
            <div key={f.title} className="text-center p-6 rounded-2xl bg-white border border-border hover:shadow-md transition-all">
              <div className="text-4xl mb-3">{f.emoji}</div>
              <h3 className="font-bold text-foreground text-lg mb-2">{f.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
        <div className="bg-gradient-to-r from-primary to-amber-500 rounded-3xl p-8 md:p-12 text-white text-center relative overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center opacity-5 text-[200px] select-none">🍛</div>
          <div className="relative">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Clock className="w-5 h-5" />
              <span className="font-medium">Order now, delivered in 30 minutes</span>
            </div>
            <h2 className="text-3xl font-extrabold mb-2">Hungry? Let's fix that.</h2>
            <p className="text-white/80 mb-6 max-w-md mx-auto">Browse our full menu and find your next favourite dish.</p>
            <Link href="/menu" className="inline-flex items-center gap-2 bg-white text-primary font-bold px-8 py-3.5 rounded-2xl hover:bg-amber-50 transition-all shadow-lg text-base">
              Order Now <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
