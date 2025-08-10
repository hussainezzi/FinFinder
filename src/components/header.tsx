import { Fish, ShoppingCart } from 'lucide-react';
import Link from 'next/link';
import { Button } from './ui/button';
import { CartSheet } from './CartSheet';

export function Header() {
  return (
    <header className="py-4 px-4 md:px-6 bg-background/80 backdrop-blur-sm sticky top-0 z-50 border-b">
      <div className="container mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <Fish className="h-8 w-8 text-primary group-hover:animate-pulse" />
          <span className="text-2xl font-bold text-primary tracking-tight font-headline">
            FinFinder
          </span>
        </Link>
        <div className="flex items-center gap-4">
            <CartSheet />
        </div>
      </div>
    </header>
  );
}
