import { Header } from '@/components/header';
import { CartClient } from './cart-client';

export default function CartPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 container mx-auto px-4 md:px-6 py-12">
        <h1 className="text-3xl md:text-4xl font-bold font-headline mb-8">Your Cart</h1>
        <CartClient />
      </main>
      <footer className="py-6 text-center text-muted-foreground">
        © {new Date().getFullYear()} FinFinder. All rights reserved.
      </footer>
    </div>
  );
}
