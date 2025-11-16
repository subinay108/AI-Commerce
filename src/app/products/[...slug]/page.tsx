
import { Button } from '../../../components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../../../components/ui/card';
import { Separator } from '../../../components/ui/separator';
import MainLayout from '../../components/MainLayout';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

async function getProduct(id: string) {
  const res = await fetch(`http://localhost:3000/api/products/${id}`, {
    cache: 'no-store',
  });

  if (!res.ok) {
    return null;
  }

  return res.json();
}

export default async function ProductPage({ params }: { params: { slug: string[] } }) {
  const productId = (await params).slug[0];
  const data = await getProduct(productId);

  if (!data) {
    return <div>Product not found</div>;
  }

  const { product } = data;

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-8">
        <Button variant="ghost" asChild className="mb-4">
          <Link href="/shop">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to products
          </Link>
        </Button>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <div className="h-[400px] bg-gray-200 rounded-lg">
              <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
            </div>
            {/* Image gallery would go here */}
          </div>
          <div>
            <h1 className="text-3xl font-bold">{product.name}</h1>
            <p className="text-2xl font-bold mt-2">₹{product.price}</p>
            <div className="mt-4">
              <span className="text-yellow-500">★★★★☆</span>
              <span className="ml-2 text-gray-600">({product.reviews.length} reviews)</span>
            </div>
            <Separator className="my-4" />
            <div>
              <h2 className="text-xl font-bold">Description</h2>
              <p className="mt-2">{product.description}</p>
            </div>
            <Separator className="my-4" />
            <div>
              <h2 className="text-xl font-bold">Specifications</h2>
              <ul className="list-disc list-inside mt-2">
                <li>Category: {product.category}</li>
                <li>Stock: {product.stock}</li>
              </ul>
            </div>
            <Separator className="my-4" />
            <div className="flex gap-4">
              <Button>Add to Cart</Button>
              <Button variant="outline">Ask AI about this product</Button>
            </div>
          </div>
        </div>
        <div className="mt-8">
          <h2 className="text-2xl font-bold">Reviews</h2>
          {product.reviews.length > 0 ? (
            product.reviews.map((review: any) => (
              <Card key={review._id} className="mt-4">
                <CardHeader>
                  <CardTitle>{review.name}</CardTitle>
                  <CardDescription>
                    <span className="text-yellow-500">★★★★★</span>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p>{review.comment}</p>
                </CardContent>
              </Card>
            ))
          ) : (
            <p>No reviews yet.</p>
          )}
        </div>
      </div>
    </MainLayout>
  );
}
