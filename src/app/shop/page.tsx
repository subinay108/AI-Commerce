'use client';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../../components/ui/card';
import Link from 'next/link';
import { Button } from '../../components/ui/button';
import MainLayout from '../components/MainLayout';
import { useProductStore } from '../store/product';
import { useCartStore } from '../store/cart';

export default function ShopPage() {
  const { products, loading, searchQuery } = useProductStore();
  const { addToCart } = useCartStore();

  return (
    <MainLayout>
      {searchQuery && !loading && (
        <div className="mb-4">
          <h2 className="text-lg font-semibold">
            Search for "{searchQuery}" ({products.length} results found)
          </h2>
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {loading ? (
          <div className="col-span-full text-center text-gray-500">
            <p>Loading products...</p>
          </div>
        ) : products.length > 0 ? (
          products.map((product) => (
            <Card key={product._id}>
              <CardHeader>
                <div className="h-48 bg-gray-200 rounded-t-lg"></div>
              </CardHeader>
              <CardContent>
                <CardTitle className="text-lg font-bold text-gray-800">
                  {product.name}
                </CardTitle>
                <CardDescription className="text-gray-600">
                  ₹{product.price}
                </CardDescription>
                <ul className="mt-2 text-sm text-gray-600">
                  <li>{product.category}</li>
                  <li>{product.stock} in stock</li>
                </ul>
                <div className="mt-4 flex items-center">
                  <span className="text-yellow-500">★★★★☆</span>
                  <span className="ml-2 text-gray-600">({product.ratings})</span>
                </div>
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button onClick={() => addToCart(product)}>Add to Cart</Button>
                <Button variant="outline" asChild>
                  <Link href={`/products/${product._id}`}>View</Link>
                </Button>
              </CardFooter>
            </Card>
          ))
        ) : (
          <div className="col-span-full text-center text-gray-500">
            <p>No products found.</p>
          </div>
        )}
      </div>
    </MainLayout>
  );
}


