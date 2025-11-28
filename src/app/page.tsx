import { Button } from '@/components/ui/button';
import { ProductCard } from '@/components/product/ProductCard';
import { products, categories } from '@/lib/placeholder-data';
import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-1');

  return (
    <div className="flex flex-col">
      <section className="relative w-full h-[50vh] md:h-[70vh] text-white">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center p-4">
          <h1 className="text-4xl md:text-6xl font-headline mb-4">
            Curated pieces for a life well-lived.
          </h1>
          <p className="max-w-2xl text-lg md:text-xl mb-8 font-body">
            Discover our collection of home decor, where every item is chosen to bring tranquility and beauty to your space.
          </p>
          <Button asChild size="lg" className="bg-primary/90 hover:bg-primary text-primary-foreground">
            <Link href="#products">Shop Now</Link>
          </Button>
        </div>
      </section>

      <section id="categories" className="py-12 md:py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-headline text-center mb-8">Browse by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {categories.map((category) => (
              <Link href={`/category/${category.slug}`} key={category.id} className="group text-center">
                <div className="relative w-full aspect-square rounded-lg overflow-hidden mb-4 transition-transform duration-300 group-hover:scale-105">
                  <Image 
                    src={PlaceHolderImages.find(p => p.id === category.imageId)?.imageUrl || ''} 
                    alt={category.name}
                    fill
                    className="object-cover"
                    data-ai-hint={PlaceHolderImages.find(p => p.id === category.imageId)?.imageHint}
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
                </div>
                <h3 className="font-headline text-xl text-foreground group-hover:text-primary transition-colors">{category.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="products" className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-headline text-center mb-8">Featured Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {products.slice(0, 8).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
