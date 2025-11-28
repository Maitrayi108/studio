import { notFound } from 'next/navigation';
import { products as allProducts } from '@/lib/placeholder-data';
import ProductDetailsClient from '@/components/product/ProductDetailsClient';

export async function generateStaticParams() {
  return allProducts.map((product) => ({
    slug: product.slug,
  }));
}

type ProductPageProps = {
  params: {
    slug: string;
  };
};

export default function ProductPage({ params }: ProductPageProps) {
  const { slug } = params;
  const product = allProducts.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  return <ProductDetailsClient product={product} />;
}
