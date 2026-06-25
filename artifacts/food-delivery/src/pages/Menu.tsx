import { useState, useEffect } from "react";
import { useSearch } from "wouter";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { menuItems, categories, Category } from "@/data/menuData";
import MenuCard from "@/components/MenuCard";

const categoryEmojis: Record<string, string> = {
  Breakfast: "🌅",
  Lunch: "☀️",
  Dinner: "🌙",
};

export default function Menu() {
  const search = useSearch();
  const params = new URLSearchParams(search);
  const initialCategory = params.get("category") as Category | null;

  const [activeCategory, setActiveCategory] = useState<Category | "All">(
    initialCategory && categories.includes(initialCategory) ? initialCategory : "All"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [vegOnly, setVegOnly] = useState(false);

  useEffect(() => {
    if (initialCategory && categories.includes(initialCategory)) {
      setActiveCategory(initialCategory);
    }
  }, [initialCategory]);

  const filtered = menuItems.filter((item) => {
    const matchCat = activeCategory === "All" || item.category === activeCategory;
    const matchSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchVeg = !vegOnly || item.isVeg;
    return matchCat && matchSearch && matchVeg;
  });

  const grouped = (activeCategory === "All"
    ? categories
    : [activeCategory]
  ).reduce<Record<string, typeof menuItems>>((acc, cat) => {
    const items = filtered.filter((i) => i.category === cat);
    if (items.length > 0) acc[cat] = items;
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-extrabold text-foreground mb-1">Our Menu</h1>
          <p className="text-muted-foreground">Fresh, authentic Indian dishes made daily</p>

          {/* Search + Filter row */}
          <div className="flex flex-col sm:flex-row gap-3 mt-5">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search dishes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <button
              onClick={() => setVegOnly(!vegOnly)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-all ${vegOnly ? "bg-green-100 text-green-700 border-green-300" : "bg-white border-border text-muted-foreground hover:border-primary/30"}`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              {vegOnly ? "Veg Only ✓" : "Veg Only"}
            </button>
          </div>
        </div>

        {/* Category tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 overflow-x-auto pb-3 scrollbar-hide">
            {(["All", ...categories] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all shrink-0 ${
                  activeCategory === cat
                    ? "bg-primary text-white shadow-sm"
                    : "bg-secondary text-foreground hover:bg-primary/10"
                }`}
              >
                {cat !== "All" && categoryEmojis[cat]} {cat}
                <span className={`text-xs ${activeCategory === cat ? "text-white/80" : "text-muted-foreground"}`}>
                  ({cat === "All" ? menuItems.length : menuItems.filter((i) => i.category === cat).length})
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Items */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {Object.keys(grouped).length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-foreground mb-2">No dishes found</h3>
            <p className="text-muted-foreground">Try adjusting your search or filters.</p>
            <button
              onClick={() => { setSearchQuery(""); setVegOnly(false); setActiveCategory("All"); }}
              className="mt-4 px-6 py-2.5 bg-primary text-white rounded-xl text-sm font-semibold hover:bg-primary/90 transition-all"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          Object.entries(grouped).map(([cat, items]) => (
            <div key={cat} className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl">{categoryEmojis[cat]}</span>
                <div>
                  <h2 className="text-xl font-bold text-foreground">{cat}</h2>
                  <p className="text-sm text-muted-foreground">{items.length} item{items.length !== 1 ? "s" : ""}</p>
                </div>
                <div className="flex-1 h-px bg-border ml-2" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {items.map((item) => (
                  <MenuCard key={item.id} item={item} />
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
