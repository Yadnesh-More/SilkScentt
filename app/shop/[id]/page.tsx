'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowLeft, Sparkles, Leaf, Droplet, Moon, Sun, Flower, Shield, Wind, Zap, Star, ShoppingBag } from 'lucide-react';
import { getProductById, products, testimonials, type Ingredient } from '@/lib/products';
import { useCart } from '@/components/cart-provider';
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

export default function ProductPage() {
  const params = useParams();
  const productId = params.id as string;
  const product = getProductById(productId);
  const { addItem } = useCart();

  if (!product) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-serif text-2xl text-foreground mb-4">
            Product Not Found
          </h1>
          <Button asChild variant="outline" className="border-primary text-primary">
            <Link href="/shop">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Shop
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  const productReviews = testimonials.filter(
    (t) => t.product === product.name
  );

  const relatedProducts = products
    .filter((p) => p.id !== product.id && p.type === product.type)
    .slice(0, 3);

  return (
    <div className="min-h-screen pt-20">
      {/* Breadcrumb */}
      <div className="bg-card border-b border-border">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-4">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/shop" className="hover:text-primary transition-colors">
              Shop
            </Link>
            <span>/</span>
            <span className="text-foreground">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Product Section */}
      <section className="py-12 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Product Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative aspect-square bg-secondary rounded-xl overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </motion.div>

            {/* Product Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div>
                <p className="text-sm tracking-widest uppercase text-primary mb-2">
                  {product.type === 'bodywash' ? 'Body Wash' : 'Luxury Soap'}
                </p>
                <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground">
                  {product.name}
                </h1>
                <p className="text-primary font-serif text-2xl mt-4">
                  {'\u20B9'}{product.price}
                </p>
              </div>

              <p className="text-muted-foreground text-lg leading-relaxed">
                {product.description}
              </p>

              {/* Skin Types */}
              <div>
                <p className="text-sm text-muted-foreground mb-3">Perfect for:</p>
                <div className="flex flex-wrap gap-2">
                  {product.skinType.map((type) => (
                    <span
                      key={type}
                      className="px-4 py-2 text-sm uppercase tracking-wider bg-primary/10 text-primary rounded-full"
                    >
                      {type}
                    </span>
                  ))}
                </div>
              </div>

              {/* Add to Cart */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button
                  onClick={() => addItem(product)}
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-10 text-sm tracking-widest uppercase flex-1"
                >
                  <ShoppingBag className="mr-2 h-5 w-5" />
                  Add to Cart
                </Button>
              </div>

              {/* Quick Info */}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
                <div className="text-center py-4">
                  <p className="font-serif text-foreground">Handcrafted</p>
                  <p className="text-sm text-muted-foreground">Small Batches</p>
                </div>
                <div className="text-center py-4">
                  <p className="font-serif text-foreground">Natural</p>
                  <p className="text-sm text-muted-foreground">Premium Ingredients</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Know Your Soap Section */}
      <section className="py-16 lg:py-24 bg-card">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <p className="text-sm tracking-widest uppercase text-primary mb-4">
              What&apos;s Inside
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-foreground">
              Key Ingredients
            </h2>
            <div className="mx-auto mt-6 w-16 h-px bg-primary/50" />
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {product.ingredients.map((ingredient, index) => (
              <IngredientCard key={index} ingredient={ingredient} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      {productReviews.length > 0 && (
        <section className="py-16 lg:py-24 bg-background">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <p className="text-sm tracking-widest uppercase text-primary mb-4">
                Customer Love
              </p>
              <h2 className="font-serif text-3xl md:text-4xl text-foreground">
                Reviews
              </h2>
              <div className="mx-auto mt-6 w-16 h-px bg-primary/50" />
            </motion.div>

            <div className="max-w-2xl mx-auto">
              {productReviews.map((review) => (
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="bg-card border border-border rounded-xl p-8"
                >
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-foreground leading-relaxed mb-6 italic">
                    &ldquo;{review.text}&rdquo;
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="font-serif text-primary">{review.name[0]}</span>
                    </div>
                    <div>
                      <p className="font-serif text-foreground">{review.name}</p>
                      <p className="text-sm text-muted-foreground">{review.location}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="py-16 lg:py-24 bg-card border-t border-border">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <p className="text-sm tracking-widest uppercase text-primary mb-4">
                You May Also Like
              </p>
              <h2 className="font-serif text-3xl md:text-4xl text-foreground">
                Related Products
              </h2>
              <div className="mx-auto mt-6 w-16 h-px bg-primary/50" />
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedProducts.map((relatedProduct, index) => (
                <motion.div
                  key={relatedProduct.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group"
                >
                  <Link href={`/shop/${relatedProduct.id}`}>
                    <div className="relative overflow-hidden bg-secondary rounded-lg aspect-[4/5]">
                      <Image
                        src={relatedProduct.image}
                        alt={relatedProduct.name}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 ring-1 ring-inset ring-primary/0 group-hover:ring-primary/30 transition-all duration-300 rounded-lg" />
                    </div>
                    <div className="mt-6 text-center">
                      <h3 className="font-serif text-lg text-foreground group-hover:text-primary transition-colors">
                        {relatedProduct.name}
                      </h3>
                      <p className="text-primary font-serif text-lg mt-2">
                        {'\u20B9'}{relatedProduct.price}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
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
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="bg-background border border-border rounded-lg p-6 text-center group hover:border-primary/30 transition-colors"
    >
      <div className="mx-auto w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
        <IconComponent className="h-6 w-6 text-primary" />
      </div>
      <h3 className="font-serif text-foreground mb-2">{ingredient.name}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">
        {ingredient.benefit}
      </p>
    </motion.div>
  );
}
