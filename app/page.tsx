import { HeroSection } from '@/components/home/hero-section';
import { FeaturedProducts } from '@/components/home/featured-products';
import { BrandStory } from '@/components/home/brand-story';
import { KnowYourSoap } from '@/components/home/know-your-soap';
import { WhyChooseUs } from '@/components/home/why-choose-us';
import { Testimonials } from '@/components/home/testimonials';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedProducts />
      <BrandStory />
      <KnowYourSoap />
      <WhyChooseUs />
      <Testimonials />
    </>
  );
}
