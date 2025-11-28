"use client";

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { products } from '@/lib/placeholder-data';
import type { Product } from '@/lib/types';
import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function SearchBar() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (query.length > 1) {
      const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(query.toLowerCase())
      );
      setResults(filteredProducts.slice(0, 5));
      setIsOpen(true);
    } else {
      setResults([]);
      setIsOpen(false);
    }
  }, [query]);
  
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  
  const handleSelect = (slug: string) => {
    router.push(`/products/${slug}`);
    setQuery('');
    setIsOpen(false);
  };

  return (
    <div className="relative w-full max-w-xs" ref={searchRef}>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search products..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full pl-9"
          onFocus={() => query.length > 1 && setIsOpen(true)}
        />
      </div>
      {isOpen && results.length > 0 && (
        <div className="absolute top-full mt-2 w-full rounded-md border bg-popover shadow-lg z-50">
          <ul>
            {results.map(product => {
                const image = PlaceHolderImages.find(p => p.id === product.imageId);
                return (
                    <li key={product.id}>
                        <Link 
                            href={`/products/${product.slug}`} 
                            onClick={() => handleSelect(product.slug)}
                            className="flex items-center gap-4 p-3 hover:bg-accent transition-colors"
                        >
                            {image && <Image src={image.imageUrl} alt={product.name} width={40} height={40} className="rounded object-cover" data-ai-hint={image.imageHint} />}
                            <span className="text-sm font-medium">{product.name}</span>
                        </Link>
                    </li>
                )
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
