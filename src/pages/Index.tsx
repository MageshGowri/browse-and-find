import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { ProductCard, Product } from "@/components/ProductCard";
import { FilterSidebar, FilterState } from "@/components/FilterSidebar";

import headphonesImg from "@/assets/product-headphones.jpg";
import watchImg from "@/assets/product-watch.jpg";
import laptopImg from "@/assets/product-laptop.jpg";
import phoneImg from "@/assets/product-phone.jpg";

const products: Product[] = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    price: 299,
    image: headphonesImg,
    category: "Audio",
    rating: 4.5,
    reviews: 128,
    inStock: true,
  },
  {
    id: 2,
    name: "Smart Watch Pro",
    price: 399,
    image: watchImg,
    category: "Wearables",
    rating: 4.8,
    reviews: 256,
    inStock: true,
  },
  {
    id: 3,
    name: "Ultra-Thin Laptop",
    price: 1299,
    image: laptopImg,
    category: "Computers",
    rating: 4.7,
    reviews: 89,
    inStock: true,
  },
  {
    id: 4,
    name: "Flagship Smartphone",
    price: 899,
    image: phoneImg,
    category: "Electronics",
    rating: 4.6,
    reviews: 312,
    inStock: false,
  },
  {
    id: 5,
    name: "Noise-Cancelling Earbuds",
    price: 199,
    image: headphonesImg,
    category: "Audio",
    rating: 4.4,
    reviews: 167,
    inStock: true,
  },
  {
    id: 6,
    name: "Gaming Laptop Elite",
    price: 1799,
    image: laptopImg,
    category: "Computers",
    rating: 4.9,
    reviews: 92,
    inStock: true,
  },
  {
    id: 7,
    name: "Fitness Smart Watch",
    price: 249,
    image: watchImg,
    category: "Wearables",
    rating: 4.3,
    reviews: 203,
    inStock: true,
  },
  {
    id: 8,
    name: "5G Smartphone Plus",
    price: 699,
    image: phoneImg,
    category: "Electronics",
    rating: 4.5,
    reviews: 178,
    inStock: true,
  },
];

const Index = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState<FilterState>({
    categories: [],
    priceRange: [0, 2000],
    minRating: 0,
    inStock: false,
  });

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      
      const matchesCategory =
        filters.categories.length === 0 ||
        filters.categories.includes(product.category);
      
      const matchesPrice =
        product.price >= filters.priceRange[0] &&
        product.price <= filters.priceRange[1];
      
      const matchesRating = product.rating >= filters.minRating;
      
      const matchesStock = !filters.inStock || product.inStock;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesPrice &&
        matchesRating &&
        matchesStock
      );
    });
  }, [searchQuery, filters]);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0 z-10 backdrop-blur-sm bg-card/95">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Product Catalog
          </h1>
          <div className="relative max-w-xl">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-background"
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="lg:w-64 flex-shrink-0">
            <FilterSidebar onFilterChange={setFilters} />
          </aside>

          {/* Products Grid */}
          <main className="flex-1">
            <div className="mb-6">
              <p className="text-muted-foreground">
                Showing {filteredProducts.length} of {products.length} products
              </p>
            </div>
            
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-xl text-muted-foreground">
                  No products found matching your criteria
                </p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Index;
