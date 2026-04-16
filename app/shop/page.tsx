'use client';

import { Suspense, useState, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Plus, SlidersHorizontal, X } from 'lucide-react';
import { products, type Product } from '@/lib/products';
import { useCart } from '@/components/cart-provider';
import { Button } from '@/components/ui/button';

const productTypes = ['all', 'soap', 'bodywash'] as const;
const skinTypes = ['all', 'oily', 'dry', 'sensitive', 'normal', 'combination', 'acne-prone', 'mature'] as const;
const priceRanges = [
  { label: 'All Prices', min: 0, max: Infinity },
  { label: 'Under \u20B9700', min: 0, max: 700 },
  { label: '\u20B9700 - \u20B91000', min: 700, max: 1000 },
  { label: 'Over \u20B91000', min: 1000, max: Infinity },
];

export default function ShopPage() {
  return (
    <Suspense fallback={<ShopPageFallback />}>
      <ShopPageContent />
    </Suspense>
  );
}

function ShopPageContent() {
  const searchParams = useSearchParams();
  const initialType = searchParams.get('type') as typeof productTypes[number] | null;
  
  const [selectedType, setSelectedType] = useState<typeof productTypes[number]>(
    initialType && productTypes.includes(initialType as typeof productTypes[number]) ? initialType as typeof productTypes[number] : 'all'
  );
  const [selectedSkinType, setSelectedSkinType] = useState<typeof skinTypes[number]>('all');
  const [selectedPriceRange, setSelectedPriceRange] = useState(0);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const { addItem } = useCart();

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      // Type filter
      if (selectedType !== 'all' && product.type !== selectedType) {
        return false;
      }
      // Skin type filter
      if (selectedSkinType !== 'all' && !product.skinType.includes(selectedSkinType)) {
        return false;
      }
      // Price filter
      const { min, max } = priceRanges[selectedPriceRange];
      if (product.price < min || product.price > max) {
        return false;
      }
      return true;
    });
  }, [selectedType, selectedSkinType, selectedPriceRange]);

  const clearFilters = () => {
    setSelectedType('all');
    setSelectedSkinType('all');
    setSelectedPriceRange(0);
  };

  const hasActiveFilters = selectedType !== 'all' || selectedSkinType !== 'all' || selectedPriceRange !== 0;

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="py-16 lg:py-24 bg-card border-b border-border">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-sm tracking-widest uppercase text-primary mb-4">
              Our Collection
            </p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground">
              Shop Luxury Skincare
            </h1>
            <p className="mt-6 text-muted-foreground max-w-2xl mx-auto">
              Discover our curated collection of handcrafted soaps and body washes,
              designed to transform your daily routine into a luxurious ritual.
            </p>
            <div className="mx-auto mt-6 w-16 h-px bg-primary/50" />
          </motion.div>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Filter Toggle (Mobile) */}
          <div className="lg:hidden mb-6">
            <Button
              variant="outline"
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="w-full justify-between border-border"
            >
              <span className="flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4" />
                Filters
              </span>
              {hasActiveFilters && (
                <span className="text-xs bg-primary text-primary-foreground px-2 py-0.5 rounded-full">
                  Active
                </span>
              )}
            </Button>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Filters Sidebar */}
            <aside
              className={`lg:w-64 flex-shrink-0 ${
                isFilterOpen ? 'block' : 'hidden lg:block'
              }`}
            >
              <div className="bg-card border border-border rounded-lg p-6 space-y-8 sticky top-24">
                <div className="flex items-center justify-between">
                  <h2 className="font-serif text-lg text-foreground">Filters</h2>
                  {hasActiveFilters && (
                    <button
                      onClick={clearFilters}
                      className="text-sm text-primary hover:text-primary/80 transition-colors"
                    >
                      Clear all
                    </button>
                  )}
                </div>

                {/* Product Type */}
                <div>
                  <h3 className="text-sm text-muted-foreground uppercase tracking-wider mb-3">
                    Product Type
                  </h3>
                  <div className="space-y-2">
                    {productTypes.map((type) => (
                      <button
                        key={type}
                        onClick={() => setSelectedType(type)}
                        className={`block w-full text-left px-3 py-2 rounded-md text-sm capitalize transition-colors ${
                          selectedType === type
                            ? 'bg-primary/10 text-primary'
                            : 'text-foreground hover:bg-secondary'
                        }`}
                      >
                        {type === 'all' ? 'All Products' : type === 'bodywash' ? 'Body Wash' : type}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Skin Type */}
                <div>
                  <h3 className="text-sm text-muted-foreground uppercase tracking-wider mb-3">
                    Skin Type
                  </h3>
                  <div className="space-y-2">
                    {skinTypes.map((type) => (
                      <button
                        key={type}
                        onClick={() => setSelectedSkinType(type)}
                        className={`block w-full text-left px-3 py-2 rounded-md text-sm capitalize transition-colors ${
                          selectedSkinType === type
                            ? 'bg-primary/10 text-primary'
                            : 'text-foreground hover:bg-secondary'
                        }`}
                      >
                        {type === 'all' ? 'All Skin Types' : type}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div>
                  <h3 className="text-sm text-muted-foreground uppercase tracking-wider mb-3">
                    Price Range
                  </h3>
                  <div className="space-y-2">
                    {priceRanges.map((range, index) => (
                      <button
                        key={range.label}
                        onClick={() => setSelectedPriceRange(index)}
                        className={`block w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                          selectedPriceRange === index
                            ? 'bg-primary/10 text-primary'
                            : 'text-foreground hover:bg-secondary'
                        }`}
                      >
                        {range.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </aside>

            {/* Products Grid */}
            <div className="flex-1">
              {/* Results Count */}
              <div className="flex items-center justify-between mb-8">
                <p className="text-muted-foreground">
                  Showing <span className="text-foreground">{filteredProducts.length}</span>{' '}
                  {filteredProducts.length === 1 ? 'product' : 'products'}
                </p>
              </div>

              {/* Grid */}
              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredProducts.map((product, index) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      index={index}
                      onAddToCart={() => addItem(product)}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <p className="text-muted-foreground mb-4">
                    No products match your current filters.
                  </p>
                  <Button
                    variant="outline"
                    onClick={clearFilters}
                    className="border-primary text-primary"
                  >
                    Clear Filters
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function ShopPageFallback() {
  return <div className="min-h-screen pt-20" />;
}

function ProductCard({
  product,
  index,
  onAddToCart,
}: {
  product: Product;
  index: number;
  onAddToCart: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group"
    >
      <div className="relative overflow-hidden bg-secondary rounded-lg aspect-[4/5]">
        {/* Product Image */}
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Overlay on Hover */}
        <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <Button
            onClick={onAddToCart}
            className="bg-primary text-primary-foreground hover:bg-primary/90 h-12 px-6 text-sm tracking-wider uppercase transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
          >
            <Plus className="mr-2 h-4 w-4" />
            Add to Cart
          </Button>
        </div>

        {/* Gold Glow Effect */}
        <div className="absolute inset-0 ring-1 ring-inset ring-primary/0 group-hover:ring-primary/30 transition-all duration-300 rounded-lg" />
      </div>

      {/* Product Info */}
      <div className="mt-6 text-center">
        <Link href={`/shop/${product.id}`} className="group/link">
          <h3 className="font-serif text-lg text-foreground group-hover/link:text-primary transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="text-sm text-muted-foreground mt-1 capitalize">
          {product.type === 'bodywash' ? 'Body Wash' : 'Soap'}
        </p>
        <p className="text-primary font-serif text-lg mt-2">{'\u20B9'}{product.price}</p>
      </div>
    </motion.div>
  );
}
