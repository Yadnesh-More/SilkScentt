'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Leaf, Droplet, Moon, Sun, Flower, Shield, Wind, Zap, X } from 'lucide-react';
import { products, type Product, type Ingredient } from '@/lib/products';
import { Button } from '@/components/ui/button';

const iconMap: Record<string, React.ElementType> = {
  sparkles: Sparkles,
  leaf: Leaf,
  droplet: Droplet,
  moon: Moon,
  sun: Sun,
  flower: Flower,
  shield: Shield,
  wind: Wind,
  zap: Zap,
  grain: Sparkles,
};

export function KnowYourSoap() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const featuredProducts = products.slice(0, 4);

  return (
    <section className="py-24 lg:py-32 bg-card relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm tracking-widest uppercase text-primary mb-4">
            Discover the Details
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground">
            Know Your Soap
          </h2>
          <p className="mt-6 text-muted-foreground max-w-2xl mx-auto">
            Click on any product to explore its premium ingredients and discover
            the perfect match for your skin type.
          </p>
          <div className="mx-auto mt-6 w-16 h-px bg-primary/50" />
        </motion.div>

        {/* Products Selection */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {featuredProducts.map((product, index) => (
            <motion.button
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onClick={() => setSelectedProduct(product)}
              className={`group relative p-6 rounded-lg border transition-all duration-300 text-left ${
                selectedProduct?.id === product.id
                  ? 'border-primary bg-primary/5'
                  : 'border-border hover:border-primary/50 bg-background'
              }`}
            >
              <div className="space-y-3">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                    selectedProduct?.id === product.id
                      ? 'bg-primary/20'
                      : 'bg-secondary group-hover:bg-primary/10'
                  }`}
                >
                  <Droplet
                    className={`h-5 w-5 transition-colors ${
                      selectedProduct?.id === product.id
                        ? 'text-primary'
                        : 'text-muted-foreground group-hover:text-primary'
                    }`}
                  />
                </div>
                <h3 className="font-serif text-foreground">{product.name}</h3>
                <p className="text-sm text-muted-foreground capitalize">
                  {product.type}
                </p>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Product Details Modal/Card */}
        <AnimatePresence mode="wait">
          {selectedProduct && (
            <motion.div
              key={selectedProduct.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="bg-background border border-border rounded-xl p-8 lg:p-12"
            >
              <div className="flex flex-col lg:flex-row gap-8">
                {/* Left: Product Info */}
                <div className="lg:w-1/3 space-y-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-serif text-2xl text-foreground">
                        {selectedProduct.name}
                      </h3>
                      <p className="text-primary font-serif text-xl mt-2">
                        ${selectedProduct.price}
                      </p>
                    </div>
                    <button
                      onClick={() => setSelectedProduct(null)}
                      className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                      aria-label="Close details"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  <p className="text-muted-foreground leading-relaxed">
                    {selectedProduct.description}
                  </p>

                  {/* Skin Types */}
                  <div>
                    <p className="text-sm text-muted-foreground mb-3">
                      Perfect for:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {selectedProduct.skinType.map((type) => (
                        <span
                          key={type}
                          className="px-3 py-1 text-xs uppercase tracking-wider bg-primary/10 text-primary rounded-full"
                        >
                          {type}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right: Ingredients */}
                <div className="lg:w-2/3">
                  <h4 className="font-serif text-lg text-foreground mb-6">
                    Key Ingredients
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {selectedProduct.ingredients.map((ingredient, index) => (
                      <IngredientCard key={index} ingredient={ingredient} index={index} />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Prompt to select */}
        {!selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12 border border-dashed border-border rounded-xl"
          >
            <Sparkles className="h-12 w-12 text-primary/30 mx-auto mb-4" />
            <p className="text-muted-foreground">
              Select a product above to explore its ingredients
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}

function IngredientCard({
  ingredient,
  index,
}: {
  ingredient: Ingredient;
  index: number;
}) {
  const IconComponent = iconMap[ingredient.icon] || Sparkles;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="p-5 bg-secondary/50 rounded-lg border border-border hover:border-primary/30 transition-colors group"
    >
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
          <IconComponent className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h5 className="font-serif text-foreground">{ingredient.name}</h5>
          <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
            {ingredient.benefit}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
