'use client';

import Link from 'next/link';
import { useAuthStore } from './store/auth';
import ShopPage from './shop/page';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { useIsMounted } from './hooks/useIsMounted';

export default function Home() {
  const { isAuthenticated } = useAuthStore();
  const isMounted = useIsMounted();

  if (!isMounted) {
    return null;
  }

  return isAuthenticated ? (
    <ShopPage />
  ) : (
    <div className="bg-white">
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-4xl font-bold text-gray-800 md:text-6xl">
          Shop with your AI Assistant
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Describe what you're looking for and let our AI find the perfect
          product for you.
        </p>
        <div className="mt-8">
          <Input
            type="text"
            placeholder="e.g., 'phone under ₹15000 with good camera'"
            className="w-full max-w-lg"
          />
        </div>
        <div className="mt-4">
          <Button asChild>
            <Link href="/shop">Shop with AI Assistant</Link>
          </Button>
        </div>
      </div>
      <div className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800">
            Trending Categories
          </h2>
          <div className="grid grid-cols-2 gap-4 mt-8 md:grid-cols-4">
            <div className="p-8 text-center bg-white rounded-lg shadow-md">
              <h3 className="text-xl font-bold text-gray-800">Smartphones</h3>
            </div>
            <div className="p-8 text-center bg-white rounded-lg shadow-md">
              <h3 className="text-xl font-bold text-gray-800">Laptops</h3>
            </div>
            <div className="p-8 text-center bg-white rounded-lg shadow-md">
              <h3 className="text-xl font-bold text-gray-800">Cameras</h3>
            </div>
            <div className="p-8 text-center bg-white rounded-lg shadow-md">
              <h3 className="text-xl font-bold text-gray-800">Headphones</h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}