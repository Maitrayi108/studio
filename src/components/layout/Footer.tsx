import Link from 'next/link';
import { Logo } from '@/components/icons';

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Logo className="h-6 w-6 text-primary" />
              <span className="font-headline text-xl font-bold">Evergreen Decor</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Aesthetic home decor for a serene and inviting atmosphere.
            </p>
          </div>
          <div>
            <h3 className="font-bold mb-4">Shop</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/category/vases" className="text-muted-foreground hover:text-foreground">Vases</Link></li>
              <li><Link href="/category/textiles" className="text-muted-foreground hover:text-foreground">Textiles</Link></li>
              <li><Link href="/category/lighting" className="text-muted-foreground hover:text-foreground">Lighting</Link></li>
              <li><Link href="/category/decor" className="text-muted-foreground hover:text-foreground">Decor</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-4">About</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Our Story</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Contact Us</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">FAQs</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-4">Follow Us</h3>
            <p className="text-sm text-muted-foreground">Stay inspired on social media.</p>
            {/* Social media icons would go here */}
          </div>
        </div>
        <div className="mt-8 border-t pt-6 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Evergreen Decor. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
