'use client';

import { motion } from 'framer-motion';
import { HandMetal, Gem, Heart, Gift } from 'lucide-react';

const features = [
  {
    icon: HandMetal,
    title: 'Handmade in Small Batches',
    description:
      'Each product is carefully crafted by hand in limited quantities, ensuring exceptional quality and attention to detail.',
  },
  {
    icon: Gem,
    title: 'Premium Ingredients',
    description:
      'We source only the finest botanicals and essential oils from around the world for an unparalleled sensory experience.',
  },
  {
    icon: Heart,
    title: 'Skin-Safe Formulations',
    description:
      'Our gentle, dermatologist-tested formulas are free from harsh chemicals, parabens, and synthetic fragrances.',
  },
  {
    icon: Gift,
    title: 'Luxury Packaging',
    description:
      'Every SilkScent product arrives in elegant, sustainable packaging designed to delight and impress.',
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-24 lg:py-32 bg-background">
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
            The SilkScent Difference
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground">
            Why Choose Us
          </h2>
          <div className="mx-auto mt-6 w-16 h-px bg-primary/50" />
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group text-center"
            >
              {/* Icon */}
              <div className="mx-auto w-20 h-20 rounded-full bg-card border border-border flex items-center justify-center group-hover:border-primary/50 transition-colors duration-300">
                <feature.icon className="h-8 w-8 text-primary" />
              </div>

              {/* Content */}
              <h3 className="font-serif text-xl text-foreground mt-6 mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
