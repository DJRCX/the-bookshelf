'use client';

import React, { useEffect, useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

const SLIDES = [
  {
    id: 1,
    title: "Discover Your Next Great Adventure",
    subtitle: "Explore our curated collection of fiction and non-fiction masterpieces.",
    image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=1200",
    cta: "Shop Now",
    href: "/catalogue"
  },
  {
    id: 2,
    title: "Minimalist Design, Maximum Impact",
    subtitle: "The Book Shelf - A place where stories speak louder than colors.",
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=1200",
    cta: "Browse Categories",
    href: "/catalogue"
  },
  {
    id: 3,
    title: "Featured This Month",
    subtitle: "Check out the books our community is raving about.",
    image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?q=80&w=1200",
    cta: "View Featured",
    href: "/catalogue?featured=true"
  }
];

export const HeroCarousel = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const intervalId = setInterval(() => emblaApi.scrollNext(), 6000);
    return () => clearInterval(intervalId);
  }, [emblaApi]);

  return (
    <div className="relative overflow-hidden bg-stone-100" ref={emblaRef}>
      <div className="flex">
        {SLIDES.map((slide) => (
          <div key={slide.id} className="relative flex-[0_0_100%] min-w-0 h-[400px] md:h-[500px]">
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              className="object-cover opacity-60"
              priority={slide.id === 1}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent flex items-center">
              <div className="container">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                  className="max-w-xl space-y-6 text-white"
                >
                  <h1 className="text-4xl md:text-6xl font-bold font-serif leading-tight">
                    {slide.title}
                  </h1>
                  <p className="text-lg md:text-xl text-stone-200">
                    {slide.subtitle}
                  </p>
                  <Button asChild size="lg" className="bg-white text-primary-900 hover:bg-stone-200 border-none font-bold">
                    <Link href={slide.href}>{slide.cta}</Link>
                  </Button>
                </motion.div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation */}
      <Button
        variant="ghost"
        size="icon"
        className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/20 hover:bg-white/40 text-white md:flex hidden"
        onClick={scrollPrev}
      >
        <ChevronLeft size={24} />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/20 hover:bg-white/40 text-white md:flex hidden"
        onClick={scrollNext}
      >
        <ChevronRight size={24} />
      </Button>
      
      {/* Dots (Optional - simplified for now) */}
    </div>
  );
};
