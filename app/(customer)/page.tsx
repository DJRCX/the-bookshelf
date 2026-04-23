'use client';

import { useEffect, useState } from 'react';
import { HeroCarousel } from '@/components/customer/HeroCarousel';
import { BookGrid } from '@/components/customer/BookGrid';
import { bookService } from '@/services/bookService';
import { Book } from '@/types';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, BookOpen, Truck, ShieldCheck, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

export default function HomePage() {
  const [featuredBooks, setFeaturedBooks] = useState<Book[]>([]);
  const [bestSellers, setBestSellers] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Small delay to ensure seed data is initialized
    const timer = setTimeout(() => {
      setFeaturedBooks(bookService.getFeaturedBooks());
      setBestSellers(bookService.getBestSellers());
      setIsLoading(false);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <HeroCarousel />

      {/* Features */}
      <section className="container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <FeatureCard 
            icon={Truck} 
            title="Fast Delivery" 
            description="Across the country with minimal wait times." 
          />
          <FeatureCard 
            icon={ShieldCheck} 
            title="Secure Payment" 
            description="100% secure payment methods and COD available." 
          />
          <FeatureCard 
            icon={BookOpen} 
            title="Huge Collection" 
            description="Over 10,000+ titles from various genres." 
          />
          <FeatureCard 
            icon={Zap} 
            title="Instant Support" 
            description="Friendly customer service available 24/7." 
          />
        </div>
      </section>

      {/* Featured Books */}
      <section className="container">
        <div className="flex items-end justify-between mb-8">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold font-serif tracking-tight">Featured Collection</h2>
            <p className="text-muted-foreground">Handpicked masterpieces just for you.</p>
          </div>
          <Button asChild variant="ghost" className="hidden md:flex">
            <Link href="/catalogue?featured=true" className="flex items-center">
              View All <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
        <BookGrid books={featuredBooks} isLoading={isLoading} limit={5} />
      </section>

      {/* Promotional Banner */}
      <section className="bg-primary-900 text-white py-16">
        <div className="container flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl space-y-4 text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-bold font-serif">Summer Reading Challenge</h2>
            <p className="text-stone-300 text-lg">
              Buy any 3 books and get a 10% discount on your entire order. 
              Limited time offer for our community members.
            </p>
          </div>
          <Button asChild size="lg" className="bg-white text-primary-900 hover:bg-stone-200">
            <Link href="/catalogue">Explore Collection</Link>
          </Button>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="container">
        <div className="flex items-end justify-between mb-8">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold font-serif tracking-tight">Best Sellers</h2>
            <p className="text-muted-foreground">Most loved books by our readers.</p>
          </div>
          <Button asChild variant="ghost" className="hidden md:flex">
            <Link href="/catalogue?bestseller=true" className="flex items-center">
              View All <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
        <BookGrid books={bestSellers} isLoading={isLoading} limit={10} />
      </section>

      {/* Newsletter */}
      <section className="container">
        <div className="bg-stone-100 rounded-3xl p-8 md:p-16 flex flex-col items-center text-center space-y-6">
          <h2 className="text-3xl font-bold font-serif">Join the Community</h2>
          <p className="text-muted-foreground max-w-md">
            Subscribe to our newsletter to receive updates on new arrivals, 
            exclusive offers, and literary news.
          </p>
          <div className="flex w-full max-w-sm items-center space-x-2">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex h-11 w-full rounded-md border border-input bg-white px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            />
            <Button className="bg-primary-900 hover:bg-primary-800 h-11">Subscribe</Button>
          </div>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, description }: { icon: LucideIcon; title: string; description: string }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="p-6 rounded-2xl bg-white border border-stone-100 shadow-sm space-y-4"
    >
      <div className="h-12 w-12 rounded-xl bg-stone-50 flex items-center justify-center text-accent-700">
        <Icon size={24} />
      </div>
      <h3 className="font-bold font-serif">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
    </motion.div>
  );
}
