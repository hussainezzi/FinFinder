import { Header } from '@/components/header';
import { fishData } from '@/lib/data';
import { FishCard } from '@/components/fish-card';
import { RecommendationTool } from '@/components/recommendation-tool';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        <section
          id="hero"
          className="container mx-auto px-4 md:px-6 py-12 md:py-16"
        >
          <RecommendationTool />
        </section>
        <section id="fish-grid" className="container mx-auto px-4 md:px-6 py-8">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-center mb-10 font-headline">
            Our Fresh Selection
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {fishData.map((fish) => (
              <FishCard key={fish.id} fish={fish} />
            ))}
          </div>
        </section>
      </main>
      <footer className="py-6 text-center text-muted-foreground">
        © {new Date().getFullYear()} FinFinder. All rights reserved.
      </footer>
    </div>
  );
}
