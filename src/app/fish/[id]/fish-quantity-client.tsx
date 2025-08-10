"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Minus, Plus, ShoppingCart } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { addItem } from '@/lib/redux/cartSlice';
import type { Fish } from '@/lib/types';

export function FishQuantityClient({ fish }: { fish: Fish }) {
  const [quantity, setQuantity] = useState(1);
  const { toast } = useToast();
  const dispatch = useDispatch();

  const handleDecrement = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  const handleIncrement = () => {
    setQuantity((prev) => prev + 1);
  };

  const handleAddToCart = () => {
    dispatch(addItem({ ...fish, quantity }));
    toast({
        title: "Added to Cart!",
        description: `You've added ${quantity} lb(s) of ${fish.name} to your cart.`,
    })
  }

  return (
    <div className="space-y-4">
        <div className="flex items-center gap-4">
            <p className="font-medium">Quantity:</p>
            <div className="flex items-center gap-2">
                <Button
                    variant="outline"
                    size="icon"
                    onClick={handleDecrement}
                    className="h-10 w-10"
                >
                    <Minus className="h-4 w-4" />
                </Button>
                <Input
                    type="number"
                    className="w-16 h-10 text-center"
                    value={quantity}
                    onChange={(e) =>
                    setQuantity(Math.max(1, parseInt(e.target.value) || 1))
                    }
                    min="1"
                />
                <Button
                    variant="outline"
                    size="icon"
                    onClick={handleIncrement}
                    className="h-10 w-10"
                >
                    <Plus className="h-4 w-4" />
                </Button>
                <span className="text-muted-foreground">lb(s)</span>
            </div>
        </div>
      <Button size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90" onClick={handleAddToCart}>
        <ShoppingCart className="mr-2 h-5 w-5" />
        Add to Cart
      </Button>
    </div>
  );
}
