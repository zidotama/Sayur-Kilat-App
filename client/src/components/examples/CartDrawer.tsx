import { useState } from 'react';
import CartDrawer, { CartItem } from '../CartDrawer';
import { Button } from '@/components/ui/button';

export default function CartDrawerExample() {
  const [open, setOpen] = useState(true);
  const [items, setItems] = useState<CartItem[]>([
    {
      id: '1',
      name: 'Selada Hijau Segar',
      price: 15000,
      unit: '500 gram',
      image: '/api/placeholder/300/300',
      quantity: 2,
    },
    {
      id: '2',
      name: 'Tomat Merah',
      price: 12000,
      unit: '1 kg',
      image: '/api/placeholder/300/300',
      quantity: 1,
    },
  ]);

  const updateQuantity = (id: string, quantity: number) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, quantity } : item
    ));
  };

  const removeItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };

  return (
    <div className="p-6">
      <Button onClick={() => setOpen(true)}>Open Cart</Button>
      <CartDrawer
        open={open}
        onClose={() => setOpen(false)}
        items={items}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
        onCheckout={() => console.log('Checkout clicked')}
      />
    </div>
  );
}
