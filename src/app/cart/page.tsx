'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { getCartItems, type Product } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { formatCurrency } from '@/lib/utils';
import { Minus, Plus, Trash2 } from 'lucide-react';
import React from 'react';

export default function CartPage() {
  const [cartItems, setCartItems] = React.useState(getCartItems());

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const shipping = 25.0;
  const total = subtotal + shipping;

  const updateQuantity = (productId: string, newQuantity: number) => {
    if (newQuantity < 1) return;
    setCartItems(cartItems.map(item => 
      item.product.id === productId ? { ...item, quantity: newQuantity } : item
    ));
  };
  
  const removeItem = (productId: string) => {
    setCartItems(cartItems.filter(item => item.product.id !== productId));
  };

  return (
    <div className="container mx-auto py-8 px-4 md:px-6">
      <h1 className="text-3xl font-bold font-headline mb-6">Panier d'achats</h1>
      {cartItems.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <p className="text-xl text-muted-foreground">Votre panier est vide.</p>
            <Button asChild className="mt-4">
              <Link href="/">Continuer vos achats</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map(({ product, quantity }) => {
              const productImage = PlaceHolderImages.find((img) => img.id === product.imageId);
              return (
                <Card key={product.id} className="flex items-center p-4">
                  <div className="relative w-24 h-24 md:w-32 md:h-32">
                    {productImage && (
                      <Image
                        src={productImage.imageUrl}
                        alt={product.name}
                        fill
                        className="rounded-md object-cover"
                        data-ai-hint={productImage.imageHint}
                      />
                    )}
                  </div>
                  <div className="ml-4 flex-1">
                    <h3 className="font-semibold text-lg">{product.name}</h3>
                    <p className="text-muted-foreground text-sm">{product.category}</p>
                    <p className="font-bold text-lg mt-2">{formatCurrency(product.price)}</p>
                  </div>
                  <div className="flex flex-col items-end gap-4">
                    <div className="flex items-center border rounded-md">
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => updateQuantity(product.id, quantity - 1)}>
                        <Minus className="h-4 w-4" />
                      </Button>
                      <span className="w-8 text-center">{quantity}</span>
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => updateQuantity(product.id, quantity + 1)}>
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                     <Button variant="outline" size="icon" className="text-muted-foreground hover:text-destructive" onClick={() => removeItem(product.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>

          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Résumé de la commande</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>Sous-total</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Livraison</span>
                  <span>{formatCurrency(shipping)}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>{formatCurrency(total)}</span>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full" size="lg">Passer à la caisse</Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
