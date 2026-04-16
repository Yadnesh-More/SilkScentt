'use client';

import { motion } from 'framer-motion';
import { Sparkles, Heart, Leaf, Award } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const values = [
  {
    icon: Heart,
    title: 'Crafted with Love',
    description:
      'Every bar and bottle is handcrafted by our master artisans who pour their passion into each creation.',
  },
  {
    icon: Leaf,
    title: 'Natural Excellence',
    description:
      'We source only the finest natural ingredients from sustainable farms and ethical suppliers worldwide.',
  },
  {
    icon: Sparkles,
    title: 'Luxury Experience',
    description:
      'From first lather to lasting fragrance, we design every moment to be an indulgent sensory journey.',
  },
  {
    icon: Award,
    title: 'Uncompromising Quality',
    description:
      'Our rigorous standards ensure that every product meets the exacting expectations of true luxury.',
  },
];

const timeline = [
  {
    year: '2018',
    title: 'The Beginning',
    description:
      'SilkScent was born from a simple desire: to transform the everyday act of bathing into something extraordinary.',
  },
  {
    year: '2019',
    title: 'First Collection',
    description:
      'We launched our signature collection with four handcrafted soaps, each telling a unique olfactory story.',
  },
  {
    year: '2021',
    title: 'Body Wash Line',
    description:
      'Expanding our offerings, we introduced silky body washes that maintain our commitment to luxury.',
  },
  {
    year: '2024',
    title: 'Global Recognition',
    description:
      'Today, SilkScent is celebrated worldwide as a beacon of artisanal skincare excellence.',
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="py-24 lg:py-32 bg-card relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
        
        <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-sm tracking-widest uppercase text-primary mb-4">
              Our Story
            </p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground">
              The Art of Luxury Skincare
            </h1>
            <div className="mx-auto mt-6 w-16 h-px bg-primary/50" />
            <p className="mt-8 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Founded on the belief that self-care should be an art form, SilkScent
              creates handcrafted skincare that transforms daily routines into
              moments of pure indulgence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <p className="text-sm tracking-widest uppercase text-primary">
                Our Philosophy
              </p>
              <h2 className="font-serif text-3xl md:text-4xl text-foreground">
                Where Tradition Meets Innovation
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  In a world of mass production, we chose a different path. Each
                  SilkScent product is born from centuries-old soap-making
                  traditions, refined through modern science to deliver
                  exceptional results.
                </p>
                <p>
                  Our journey begins with sourcing the world&apos;s finest ingredients:
                  French lavender fields kissed by the Mediterranean sun, ancient
                  oud forests of Southeast Asia, and the pristine sandalwood groves
                  of Mysore. Every element is carefully selected for its purity
                  and potency.
                </p>
                <p>
                  In our atelier, master artisans blend these precious ingredients
                  using techniques passed down through generations. The result is
                  skincare that nourishes your body while captivating your senses.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="aspect-[4/5] bg-card rounded-xl border border-border p-8 flex items-center justify-center">
                <div className="text-center space-y-4">
                  <Sparkles className="h-16 w-16 text-primary mx-auto" />
                  <p className="font-serif text-2xl text-foreground">
                    &ldquo;True luxury is an experience that touches all senses&rdquo;
                  </p>
                  <p className="text-primary italic">- SilkScent Founders</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 lg:py-32 bg-card">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-sm tracking-widest uppercase text-primary mb-4">
              What We Stand For
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-foreground">
              Our Values
            </h2>
            <div className="mx-auto mt-6 w-16 h-px bg-primary/50" />
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="mx-auto w-16 h-16 rounded-full bg-background border border-border flex items-center justify-center group-hover:border-primary/50 transition-colors">
                  <value.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-serif text-xl text-foreground mt-6 mb-3">
                  {value.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-sm tracking-widest uppercase text-primary mb-4">
              Our Journey
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-foreground">
              Milestones
            </h2>
            <div className="mx-auto mt-6 w-16 h-px bg-primary/50" />
          </motion.div>

          <div className="space-y-12">
            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex gap-8 items-start"
              >
                <div className="flex-shrink-0 w-20 text-right">
                  <span className="font-serif text-2xl text-primary">
                    {item.year}
                  </span>
                </div>
                <div className="relative pt-1">
                  <div className="absolute top-2 left-0 w-3 h-3 rounded-full bg-primary" />
                  <div className="absolute top-5 left-1 bottom-0 w-px bg-border" />
                </div>
                <div className="flex-1 pb-12 pl-4">
                  <h3 className="font-serif text-xl text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 lg:py-32 bg-card">
        <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <h2 className="font-serif text-3xl md:text-4xl text-foreground">
              Experience the SilkScent Difference
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Join thousands who have transformed their daily routine into a
              luxurious ritual. Discover our curated collection today.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-10 text-sm tracking-widest uppercase"
            >
              <Link href="/shop">Shop Collection</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
