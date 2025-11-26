import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { formatCurrency } from '@/lib/utils';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star, Heart, ShoppingCart } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const productImage = PlaceHolderImages.find((img) => img.id === product.imageId);

  return (
    <Card className="flex flex-col overflow-hidden group transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1">
      <CardHeader className="p-0 relative">
        <Link href={`/product/${product.slug}`}>
          <Badge className="absolute top-2 left-2 z-10">{product.category}</Badge>
          {productImage && (
            <Image
              src={productImage.imageUrl}
              alt={product.name}
              width={600}
              height={400}
              className="object-cover w-full h-48 group-hover:scale-105 transition-transform duration-300"
              data-ai-hint={productImage.imageHint}
            />
          )}
        </Link>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <Link href={`/product/${product.slug}`} className="space-y-2">
          <h3 className="font-semibold text-lg leading-tight truncate">{product.name}</h3>
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.round(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'fill-muted stroke-muted-foreground'
                }`}
              />
            ))}
            <span className="text-xs text-muted-foreground ml-1">({product.rating.toFixed(1)})</span>
          </div>
        </Link>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex justify-between items-center">
        <p className="font-bold text-xl">{formatCurrency(product.price)}</p>
        <div className="flex items-center gap-1">
          <Button variant="outline" size="icon" className="w-9 h-9">
            <Heart className="w-4 h-4" />
          </Button>
          <Button variant="default" size="icon" className="w-9 h-9">
            <ShoppingCart className="w-4 h-4" />
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;
