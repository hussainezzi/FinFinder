export interface Fish {
  id: string;
  name: string;
  price: number;
  description: string;
  longDescription: string;
  dataAiHint: string;
}

export interface CartItem extends Fish {
    quantity: number;
}
