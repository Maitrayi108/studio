import { notFound } from 'next/navigation';
import { products, categories } from '@/lib/placeholder-data';
import { ProductCard } from '@/components/product/ProductCard';
import type { Product } from '@/lib/types';

export async function generateStaticParams() {
  return categories.map((category) => ({
    slug: category.slug,
  }));
}

type CategoryPageProps = {
  params: {
    slug: string;
  };
};

export default function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = params;
  const category = categories.find((c) => c.slug === slug);
  
  if (!category) {
    notFound();
  }

  const categoryProducts = products.filter(p => p.category === category.slug);

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-headline mb-2 capitalize">{category.name}</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Discover our curated collection of {category.name.toLowerCase()}.</p>
      </div>
      
      {categoryProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {categoryProducts.map((product: Product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
            <p className="text-muted-foreground">No products found in this category yet.</p>
        </div>
      )}
    </div>
  );
}
