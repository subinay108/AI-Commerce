'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '../store/auth';
import { useProductStore } from '../store/product';
import { Button } from '../../components/ui/button';
import { useIsMounted } from '../hooks/useIsMounted';
import { Input } from '../../components/ui/input';
import { useCartStore } from '../store/cart';
import { ShoppingBag, User, Package, LogOut, Search } from 'lucide-react';

function CartIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  );
}

export default function Header() {
  const { isAuthenticated, logout } = useAuthStore();
  const { items } = useCartStore();
  const { searchQuery, setSearchQuery, setProducts, setLoading } = useProductStore();
  const router = useRouter();
  const isMounted = useIsMounted();

  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);

  const handleSearch = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/products?search=${searchQuery}`);
      if (response.ok) {
        const data = await response.json();
        setProducts(data.products);
      }
    } catch (error) {
      console.error('Failed to fetch products:', error);
    } finally {
      setLoading(false);
    }
    router.push('/shop');
  };

  if (!isMounted) {
    return null;
  }

  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between space-x-4">
        <Link href="/" className="text-2xl font-bold text-gray-800">
          AI-Commerce
        </Link>
        <div className="relative flex-grow max-w-md">
          <Input
            type="text"
            placeholder="Search products..."
            className="w-full pr-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          />
          <Button variant="ghost" size="icon" className="absolute top-0 right-0 h-full" onClick={handleSearch}>
            <Search className="h-5 w-5 text-gray-500" />
          </Button>
        </div>
        <nav>
          <ul className="flex space-x-4 items-center">
            {isAuthenticated ? (
              <>
                <li>
                  <Link href="/shop" className="flex flex-col items-center text-gray-600 hover:text-gray-800">
                    <ShoppingBag size={24} />
                    <span className="text-xs">Shop</span>
                  </Link>
                </li>
                <li>
                  <Link href="/cart" className="flex flex-col items-center text-gray-600 hover:text-gray-800 relative">
                    <CartIcon />
                    {totalItems > 0 && (
                      <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-4 w-4 flex items-center justify-center">
                        {totalItems}
                      </span>
                    )}
                    <span className="text-xs">Cart</span>
                  </Link>
                </li>
                <li>
                  <Link href="/profile" className="flex flex-col items-center text-gray-600 hover:text-gray-800">
                    <User size={24} />
                    <span className="text-xs">Profile</span>
                  </Link>
                </li>
                <li>
                  <Link href="/order" className="flex flex-col items-center text-gray-600 hover:text-gray-800">
                    <Package size={24} />
                    <span className="text-xs">Orders</span>
                  </Link>
                </li>
                <li>
                  <button onClick={logout} className="flex flex-col items-center text-gray-600 hover:text-gray-800">
                    <LogOut size={24} />
                    <span className="text-xs">Logout</span>
                  </button>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Button variant="ghost" asChild>
                    <Link href="/login">Login</Link>
                  </Button>
                </li>
                <li>
                  <Button variant="ghost" asChild>
                    <Link href="/signup">Sign Up</Link>
                  </Button>
                </li>
              </>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
}
