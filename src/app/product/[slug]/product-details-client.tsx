
'use client';
import React from 'react';
import Image from 'next/image';
import { type Product } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Star, Heart, ShoppingCart } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';

export default function ProductDetailsClient({ product }: { product: Product }) {
  const [rating, setRating] = React.useState(Math.round(product.rating));
  const [hover, setHover] = React.useState(0);

  const productImage = PlaceHolderImages.find((img) => img.id === product.imageId);
  
  const reviews = [
    {
      id: 1,
      author: "Jane Doe",
      avatar: "https://i.pravatar.cc/150?u=jane.doe@email.com",
      rating: 5,
      comment: "Super produit ! Très confortable et la qualité est au rendez-vous. Je recommande vivement."
    },
    {
      id: 2,
      author: "John Smith",
      avatar: "https://i.pravatar.cc/150?u=john.smith@email.com",
      rating: 4,
      comment: "Bon t-shirt, taille bien. La couleur est un peu différente de la photo mais ça reste joli."
    }
  ]

  return (
    <div className="container mx-auto py-8 px-4 md:px-6">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        <div className="relative">
          {productImage && (
            <div className="aspect-square relative rounded-lg overflow-hidden shadow-lg">
              <Image
                src={productImage.imageUrl}
                alt={product.name}
                fill
                className="object-cover"
                data-ai-hint={productImage.imageHint}
              />
            </div>
          )}
          <Badge className="absolute top-4 left-4">{product.category}</Badge>
        </div>
        <div className="space-y-4">
          <h1 className="text-3xl lg:text-4xl font-bold font-headline">{product.name}</h1>
          
          <div className="flex items-center gap-2">
             <div className="flex items-center gap-1">
                {[...Array(5)].map((_, index) => {
                  const starValue = index + 1;
                  return (
                    <button
                      key={starValue}
                      type="button"
                      onClick={() => setRating(starValue)}
                      onMouseEnter={() => setHover(starValue)}
                      onMouseLeave={() => setHover(0)}
                      className="focus:outline-none"
                    >
                      <Star
                        className={`w-5 h-5 cursor-pointer transition-colors ${
                          starValue <= (hover || rating) ? 'fill-yellow-400 text-yellow-400' : 'fill-muted stroke-muted-foreground'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
              <span className="text-sm text-muted-foreground">({product.rating.toFixed(1)} évaluation)</span>
          </div>

          <p className="text-3xl font-bold">{formatCurrency(product.price)}</p>
          
          <Separator />

          <p className="text-muted-foreground leading-relaxed">{product.description}</p>
          
          <div className="flex items-center gap-2 pt-4">
            <Button size="lg" className="flex-1">
              <ShoppingCart className="mr-2 h-5 w-5" /> Ajouter au panier
            </Button>
            <Button size="lg" variant="outline">
              <Heart className="mr-2 h-5 w-5" /> Ajouter à la liste de souhaits
            </Button>
          </div>
          
          <Accordion type="single" collapsible className="w-full pt-4">
            <AccordionItem value="item-1">
              <AccordionTrigger>Spécifications</AccordionTrigger>
              <AccordionContent>
                <ul className="space-y-2 text-muted-foreground">
                  {Object.entries(product.specs).map(([key, value]) => (
                    <li key={key} className="flex justify-between">
                      <span className="font-medium text-foreground">{key}:</span>
                      <span>{value}</span>
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>Livraison & Retours</AccordionTrigger>
              <AccordionContent>
                Livraison gratuite pour les commandes de plus de 50 $. Retours faciles sous 30 jours. Nous nous engageons à votre satisfaction.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
      <Separator className="my-12" />
      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-2xl font-bold font-headline mb-6">Avis des clients ({reviews.length})</h2>
          <div className="space-y-6">
            {reviews.map(review => (
              <Card key={review.id}>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={review.avatar} alt={`@${review.author}`} />
                      <AvatarFallback>{review.author.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <p className="font-semibold">{review.author}</p>
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'fill-muted stroke-muted-foreground'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-muted-foreground mt-2">{review.comment}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-bold font-headline mb-6">Laisser un commentaire</h2>
          <form className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="comment">Votre commentaire</Label>
              <Textarea id="comment" placeholder="Donnez votre avis sur ce produit..." rows={4} />
            </div>
             <div className="space-y-2">
                <Label>Note</Label>
                 <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, index) => {
                      const starValue = index + 1;
                      return (
                        <button
                          key={starValue}
                          type="button"
                          className="focus:outline-none"
                        >
                          <Star
                            className={`w-6 h-6 cursor-pointer transition-colors fill-muted stroke-muted-foreground`}
                          />
                        </button>
                      );
                    })}
                  </div>
              </div>
            <Button type="submit">Soumettre le commentaire</Button>
          </form>
        </div>
      </div>
    </div>
  );
}
