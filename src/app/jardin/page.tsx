import ProductCard from '@/components/product-card';
import { getProducts } from '@/lib/data';

export default function JardinPage() {
  const allProducts = getProducts();
  const jardinProducts = allProducts.filter((product) => product.category === 'Jardin');

  return (
    <div className="container mx-auto py-8 px-4 md:px-6">
      <header className="mb-8">
        <h1 className="text-3xl font-bold font-headline">Jardin</h1>
        <p className="text-muted-foreground">Tout ce dont vous avez besoin pour un jardin florissant.</p>
      </header>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
        {jardinProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
