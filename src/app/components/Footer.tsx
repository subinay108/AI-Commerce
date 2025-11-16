import { Card, CardContent } from '../../components/ui/card';

export default function Footer() {
  return (
    <Card className="rounded-none border-x-0 border-b-0">
      <CardContent className="container mx-auto px-4 py-4 text-center text-gray-600">
        <p>&copy; 2025 AI-Commerce. All rights reserved.</p>
      </CardContent>
    </Card>
  );
}
