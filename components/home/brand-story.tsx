'use client';

import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export function BrandStory() {
  return (
    <section className="py-24 lg:py-32 bg-background relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-1/3 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      <div className="absolute bottom-0 right-0 w-1/3 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          {/* Icon */}
          <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
            <Sparkles className="h-8 w-8 text-primary" />
          </div>

          {/* Title */}
          <p className="text-sm tracking-widest uppercase text-primary">
            Our Philosophy
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground">
            The SilkScent Experience
          </h2>

          {/* Story */}
          <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
            <p>
              Each SilkScent creation begins with a vision: to transform the
              mundane act of bathing into a moment of pure indulgence. Our master
              artisans blend rare botanical extracts with time-honored techniques,
              crafting products that honor both tradition and innovation.
            </p>
            <p>
              We source only the finest natural ingredients from around the world
              &mdash; French lavender from Provence, oud from the forests of Southeast
              Asia, and sandalwood from the mystic hills of Mysore. Every bar and
              bottle tells a story of craftsmanship, luxury, and the pursuit of
              perfection.
            </p>
          </div>

          {/* Signature Line */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mx-auto w-24 h-px bg-primary/50"
          />

          {/* Signature */}
          <p className="font-serif text-primary italic text-xl">
            &ldquo;Where luxury meets nature&rdquo;
          </p>
        </motion.div>
      </div>
    </section>
  );
}
