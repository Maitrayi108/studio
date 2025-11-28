'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { User, ShoppingBag, MapPin, LogOut } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Card } from '@/components/ui/card';

const navItems = [
  { href: '/profile', label: 'My Profile', icon: User },
  { href: '/profile/orders', label: 'My Orders', icon: ShoppingBag },
  { href: '/profile/addresses', label: 'Address Book', icon: MapPin },
];

export function ProfileNav() {
  const pathname = usePathname();

  return (
    <Card>
      <nav className="p-4">
        <ul className="space-y-1">
          {navItems.map((item) => {
            // Check for exact match for profile page, and startsWith for sub-pages
            const isActive = item.href === '/profile' 
              ? pathname === item.href 
              : pathname.startsWith(item.href);

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:bg-secondary hover:text-secondary-foreground'
                  )}
                >
                  <item.icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
           <li>
              <Link
                href="/"
                className={cn(
                  'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors text-muted-foreground hover:bg-destructive/10 hover:text-destructive'
                )}
              >
                <LogOut className="h-4 w-4" />
                <span>Log Out</span>
              </Link>
            </li>
        </ul>
      </nav>
    </Card>
  );
}
