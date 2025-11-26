
import { notFound } from 'next/navigation';
import { getProductBySlug } from '@/lib/data';
import ProductDetailsClient from './product-details-client';

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProductBySlug(params.slug);

  if (!product) {
    notFound();
  }

  return <ProductDetailsClient product={product} />;
}
