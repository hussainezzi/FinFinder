"use client";

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { WandSparkles, LoaderCircle } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

import {
  personalizedFishRecommendations,
  type PersonalizedFishRecommendationsOutput,
} from '@/ai/flows/personalized-fish-recommendations';

const formSchema = z.object({
  tastePreferences: z.string({
    required_error: 'Please select a taste preference.',
  }),
  cookingStyle: z.string({ required_error: 'Please select a cooking style.' }),
});

export function RecommendationTool() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] =
    useState<PersonalizedFishRecommendationsOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setError(null);
    try {
      const recommendation = await personalizedFishRecommendations(values);
      setResult(recommendation);
    } catch (e) {
      setError("Sorry, we couldn't find a recommendation. Please try again.");
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Card className="max-w-2xl mx-auto shadow-lg">
        <CardHeader className="text-center">
          <WandSparkles className="mx-auto h-10 w-10 text-accent mb-2" />
          <CardTitle className="text-3xl font-headline">
            Personalized Fish Finder
          </CardTitle>
          <CardDescription className="text-base">
            Tell us what you like, and we'll find the perfect fish for you!
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="tastePreferences"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Taste Preferences</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a taste profile..." />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="mild">Mild</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="strong">Strong / Oily</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="cookingStyle"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Preferred Cooking Style</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a cooking style..." />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="grilling">Grilling</SelectItem>
                        <SelectItem value="frying">Frying</SelectItem>
                        <SelectItem value="baking">Baking</SelectItem>
                        <SelectItem value="steaming">Steaming</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? (
                  <>
                    <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                    Finding...
                  </>
                ) : (
                  'Get Recommendation'
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
        {error && (
            <CardFooter>
                 <Alert variant="destructive" className="w-full">
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            </CardFooter>
        )}
      </Card>

      <Dialog open={!!result} onOpenChange={() => setResult(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-headline text-2xl">
              We recommend: {result?.fishName}
            </DialogTitle>
            <DialogDescription>
              {result?.description}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold">Flavor Profile</h4>
              <p className="text-sm text-muted-foreground">{result?.flavorProfile}</p>
            </div>
            <div>
              <h4 className="font-semibold">Best For</h4>
              <p className="text-sm text-muted-foreground">{result?.suitableCookingMethods}</p>
            </div>
          </div>
          <DialogFooter>
            <Button onClick={() => setResult(null)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
