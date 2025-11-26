import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { PlusCircle } from "lucide-react";
import { getProducts } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Link from "next/link";

export default function ProductsPage() {
    const products = getProducts();

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-semibold">Produits</h1>
        <Button asChild>
          <Link href="/admin/products/new">
            <PlusCircle className="mr-2 h-4 w-4" />
            Ajouter un produit
          </Link>
        </Button>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Gestion des produits</CardTitle>
          <CardDescription>Ajoutez, modifiez et supprimez des produits de votre boutique.</CardDescription>
        </CardHeader>
        <CardContent>
           <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="hidden w-[100px] sm:table-cell">
                  <span className="sr-only">Image</span>
                </TableHead>
                <TableHead>Nom</TableHead>
                <TableHead>Catégorie</TableHead>
                <TableHead className="hidden md:table-cell">Prix</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.map(product => {
                  const productImage = PlaceHolderImages.find(p => p.id === product.imageId)
                  return (
                    <TableRow key={product.id}>
                        <TableCell className="hidden sm:table-cell">
                        {productImage && (
                             <Image
                                alt={product.name}
                                className="aspect-square rounded-md object-cover"
                                height="64"
                                src={productImage.imageUrl}
                                width="64"
                                data-ai-hint={productImage.imageHint}
                            />
                        )}
                        </TableCell>
                        <TableCell className="font-medium">{product.name}</TableCell>
                        <TableCell>{product.category}</TableCell>
                        <TableCell className="hidden md:table-cell">{formatCurrency(product.price)}</TableCell>
                         <TableCell>
                            {/* Actions dropdown could go here */}
                         </TableCell>
                    </TableRow>
                  )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
