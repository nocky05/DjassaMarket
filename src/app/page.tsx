'use client';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import ProductCard from '@/components/product-card';
import { getCategories, getFeaturedProducts } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight } from 'lucide-react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import Autoplay from "embla-carousel-autoplay"

export default function Home() {
  const categories = getCategories();
  const featuredProducts = getFeaturedProducts();
  const heroImages = PlaceHolderImages.filter((img) => img.id.startsWith('hero-'));
  
  const plugin = React.useRef(
    Autoplay({ delay: 3000, stopOnInteraction: true })
  )
  
  const categoryPaths: { [key: string]: string } = {
    'Accueil': '/',
    'Mode': '/mode',
    'Jardin': '/jardin',
    'Jouets': '/jouets',
  };


  return (
    <div className="space-y-16">
       <section className="relative w-full h-[50vh] md:h-[70vh] text-white">
        <Carousel 
          className="w-full h-full" 
          opts={{ loop: true }}
          plugins={[plugin.current]}
          onMouseEnter={plugin.current.stop}
          onMouseLeave={plugin.current.reset}
        >
          <CarouselContent>
            {heroImages.map((heroImage, index) => (
              <CarouselItem key={heroImage.id}>
                <div className="relative w-full h-[50vh] md:h-[70vh]">
                  <Image
                    src={heroImage.imageUrl}
                    alt={heroImage.description}
                    fill
                    className="object-cover object-center"
                    priority={index === 0}
                    data-ai-hint={heroImage.imageHint}
                  />
                   <div className="absolute inset-0 bg-black/50" />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 z-10 hidden md:flex" />
          <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 z-10 hidden md:flex" />
        </Carousel>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
          <h1 className="text-4xl md:text-6xl font-bold font-headline tracking-tight">
            Des offres imbattables sur des milliers d'articles
          </h1>
          <p className="mt-4 text-lg md:text-xl max-w-2xl">
            Découvrez notre vaste collection d'articles pour tous vos besoins et envies.
          </p>
          <Button asChild size="lg" className="mt-8 bg-primary hover:bg-accent text-primary-foreground">
            <Link href="#featured-products">
              Acheter maintenant <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </div>
      </section>

      <section className="container mx-auto px-4 md:px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold font-headline tracking-tight">Acheter par catégorie</h2>
          <p className="mt-2 text-muted-foreground">Explorez notre large gamme de catégories de produits.</p>
        </div>
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {categories.map((category) => {
            const categoryImage = PlaceHolderImages.find((img) => img.id === category.imageId);
            const categoryPath = categoryPaths[category.name] || '#';
            return (
              <Link href={categoryPath} key={category.id}>
                <Card className="overflow-hidden group transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1">
                  <CardHeader className="p-0">
                    {categoryImage && (
                      <Image
                        src={categoryImage.imageUrl}
                        alt={category.name}
                        width={400}
                        height={300}
                        className="object-cover w-full h-40"
                        data-ai-hint={categoryImage.imageHint}
                      />
                    )}
                  </CardHeader>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-lg">{category.name}</h3>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      <section id="featured-products" className="container mx-auto px-4 md:px-6 mb-32">
        <div className="text-center">
          <h2 className="text-3xl font-bold font-headline tracking-tight">Produits en vedette</h2>
          <p className="mt-2 text-muted-foreground">Découvrez notre sélection de produits phares.</p>
        </div>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
