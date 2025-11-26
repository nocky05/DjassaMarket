
'use client';
import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { getCategories } from "@/lib/data";
import Link from "next/link";
import { PlusCircle, Trash2 } from "lucide-react";

export default function NewProductPage() {
    const categories = getCategories();
    const [specs, setSpecs] = useState([{ key: '', value: '' }]);

    const addSpecField = () => {
        setSpecs([...specs, { key: '', value: '' }]);
    };

    const removeSpecField = (index: number) => {
        const newSpecs = specs.filter((_, i) => i !== index);
        setSpecs(newSpecs);
    };

    const handleSpecChange = (index: number, field: 'key' | 'value', value: string) => {
        const newSpecs = [...specs];
        newSpecs[index][field] = value;
        setSpecs(newSpecs);
    };


  return (
    <Card>
      <CardHeader>
        <CardTitle>Ajouter un nouveau produit</CardTitle>
        <CardDescription>Remplissez les informations ci-dessous pour ajouter un nouveau produit à votre boutique.</CardDescription>
      </CardHeader>
      <CardContent>
        <form className="grid gap-6">
          <div className="grid gap-2">
            <Label htmlFor="name">Nom du produit</Label>
            <Input id="name" placeholder="Ex: T-Shirt en Coton" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" placeholder="Décrivez votre produit en détail." />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
                <Label htmlFor="price">Prix</Label>
                <Input id="price" type="number" placeholder="Ex: 29.99" />
            </div>
            <div className="grid gap-2">
                <Label htmlFor="category">Catégorie</Label>
                <Select>
                    <SelectTrigger id="category">
                        <SelectValue placeholder="Sélectionner une catégorie" />
                    </SelectTrigger>
                    <SelectContent>
                        {categories.map(category => (
                            <SelectItem key={category.id} value={category.id}>{category.name}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
          </div>
           <div className="grid gap-2">
            <Label htmlFor="imageUrl">URL de l'image</Label>
            <Input id="imageUrl" placeholder="https://exemple.com/image.jpg" />
          </div>

          <div className="grid gap-4">
            <Label>Caractéristiques</Label>
            {specs.map((spec, index) => (
                <div key={index} className="flex items-center gap-2">
                    <Input 
                        placeholder="Caractéristique (ex: Taille)" 
                        value={spec.key}
                        onChange={(e) => handleSpecChange(index, 'key', e.target.value)}
                    />
                    <Input 
                        placeholder="Valeur (ex: M)" 
                        value={spec.value}
                        onChange={(e) => handleSpecChange(index, 'value', e.target.value)}
                    />
                    <Button variant="ghost" size="icon" onClick={() => removeSpecField(index)} className="text-muted-foreground hover:text-destructive">
                        <Trash2 className="h-4 w-4" />
                    </Button>
                </div>
            ))}
             <Button variant="outline" size="sm" onClick={addSpecField} className="mt-2 w-fit">
                <PlusCircle className="mr-2 h-4 w-4" />
                Ajouter une caractéristique
            </Button>
          </div>
        </form>
      </CardContent>
      <CardFooter className="flex justify-end gap-2">
        <Button variant="outline" asChild>
            <Link href="/admin/products">Annuler</Link>
        </Button>
        <Button>Enregistrer le produit</Button>
      </CardFooter>
    </Card>
  );
}
