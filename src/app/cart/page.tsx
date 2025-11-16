
'use client';

import { useCartStore } from '../store/cart';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '../../components/ui/card';
import Link from 'next/link';
import MainLayout from '../components/MainLayout';

export default function CartPage() {
  const { items, removeFromCart, updateQuantity } = useCartStore();

  const total = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <MainLayout>
      <Card>
        <CardHeader>
          <CardTitle>Shopping Cart</CardTitle>
        </CardHeader>
        <CardContent>
          {items.length > 0 ? (
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item._id} className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="h-16 w-16 bg-gray-200 rounded-lg"></div>
                    <div>
                      <h3 className="font-semibold">{item.name}</h3>
                      <p className="text-sm text-gray-500">₹{item.price}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      <Button
                        size="sm"
                        onClick={() => updateQuantity(item._id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                      >
                        -
                      </Button>
                      <span>{item.quantity}</span>
                      <Button
                        size="sm"
                        onClick={() => updateQuantity(item._id, item.quantity + 1)}
                      >
                        +
                      </Button>
                    </div>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => removeFromCart(item._id)}
                    >
                      Remove
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center text-gray-500">
              <p>Your cart is empty.</p>
              <Button asChild className="mt-4">
                <Link href="/shop">Continue Shopping</Link>
              </Button>
            </div>
          )}
        </CardContent>
        {items.length > 0 && (
          <CardFooter className="flex justify-between items-center">
            <div className="text-lg font-semibold">
              Total: ₹{total.toFixed(2)}
            </div>
            <Button asChild>
              <Link href="/checkout">Checkout</Link>
            </Button>
          </CardFooter>
        )}
      </Card>
    </MainLayout>
  );
}

