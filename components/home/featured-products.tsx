'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { getFeaturedProducts } from '@/lib/products';
import { useCart } from '@/components/cart-provider';
import { Button } from '@/components/ui/button';

export function FeaturedProducts() {
  const featuredProducts = getFeaturedProducts().slice(0, 6);
  const { addItem } = useCart();

  return (
    <section className="py-24 lg:py-32 bg-card">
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
            Curated Selection
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground">
            Featured Collection
          </h2>
          <div className="mx-auto mt-6 w-16 h-px bg-primary/50" />
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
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
                    onClick={() => addItem(product)}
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
                  {product.type}
                </p>
                <p className="text-primary font-serif text-lg mt-2">
                  {'\u20B9'}{product.price}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground h-12 px-8 text-sm tracking-widest uppercase"
          >
            <Link href="/shop">View All Products</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
