import { notFound } from 'next/navigation';
import Image from 'next/image';
import { fishData } from '@/lib/data';
import { Header } from '@/components/header';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { ShoppingCart } from 'lucide-react';
import { FishQuantityClient } from './fish-quantity-client';

export default function FishDetailPage({ params }: { params: { id: string } }) {
  const fish = fishData.find((f) => f.id === params.id);

  if (!fish) {
    notFound();
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 container mx-auto px-4 md:px-6 py-12">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-start">
          <div className="relative aspect-square rounded-lg overflow-hidden shadow-lg group">
            <Image
              src={`https://placehold.co/600x600.png`}
              alt={fish.name}
              data-ai-hint={fish.dataAiHint}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <div className="flex flex-col h-full">
            <h1 className="text-4xl lg:text-5xl font-bold font-headline">
              {fish.name}
            </h1>
            <p className="text-2xl font-semibold text-primary mt-2">
              ${fish.price.toFixed(2)}
              <span className="text-base font-normal text-muted-foreground">
                /lb
              </span>
            </p>
            <Separator className="my-6" />
            <p className="text-muted-foreground leading-relaxed text-lg">
              {fish.longDescription}
            </p>
            <div className="mt-auto pt-8">
              <FishQuantityClient fish={fish} />
            </div>
          </div>
        </div>
      </main>
      <footer className="py-6 text-center text-muted-foreground">
        © {new Date().getFullYear()} FinFinder. All rights reserved.
      </footer>
    </div>
  );
}
