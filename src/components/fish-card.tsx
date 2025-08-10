import Link from 'next/link';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import type { Fish } from '@/lib/types';
import { ArrowRight } from 'lucide-react';

interface FishCardProps {
  fish: Fish;
}

export function FishCard({ fish }: FishCardProps) {
  return (
    <Link href={`/fish/${fish.id}`} className="group block">
      <Card className="h-full flex flex-col overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
        <CardHeader className="p-0">
          <div className="relative h-56 w-full">
            <Image
              src={`https://placehold.co/600x400.png`}
              alt={fish.name}
              data-ai-hint={fish.dataAiHint}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        </CardHeader>
        <CardContent className="p-6 flex-grow">
          <CardTitle className="text-2xl font-headline mb-2 group-hover:text-primary transition-colors">
            {fish.name}
          </CardTitle>
          <CardDescription>{fish.description}</CardDescription>
        </CardContent>
        <CardFooter className="p-6 pt-0 flex justify-between items-center">
          <p className="text-xl font-bold text-primary">
            ${fish.price.toFixed(2)}
            <span className="text-sm font-normal text-muted-foreground">
              /lb
            </span>
          </p>
          <div className="flex items-center text-accent font-semibold">
            Details
            <ArrowRight className="ml-2 h-4 w-4 transform transition-transform duration-300 group-hover:translate-x-1" />
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
