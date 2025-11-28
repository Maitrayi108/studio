import { notFound } from 'next/navigation';
import { orders, products, addresses } from '@/lib/placeholder-data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Link from 'next/link';

type OrderDetailPageProps = {
  params: {
    id: string;
  };
};

export default function OrderDetailPage({ params }: OrderDetailPageProps) {
  const order = orders.find(o => o.id === params.id);

  if (!order) {
    notFound();
  }
  
  const shippingAddress = order.shippingAddress;

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:justify-between md:items-center">
            <div>
              <CardTitle className="text-2xl font-headline">Order {order.id}</CardTitle>
              <CardDescription>
                Placed on {new Date(order.date).toLocaleDateString()}
              </CardDescription>
            </div>
            <Badge className="w-fit mt-2 md:mt-0 bg-primary/20 text-primary-foreground border-primary/20">{order.status}</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
                <h3 className="font-bold mb-2">Shipping Address</h3>
                <div className="text-sm text-muted-foreground">
                    <p>{shippingAddress.name}</p>
                    <p>{shippingAddress.street}</p>
                    <p>{shippingAddress.city}, {shippingAddress.state} {shippingAddress.zip}</p>
                </div>
            </div>
             <div>
                <h3 className="font-bold mb-2">Payment Summary</h3>
                <div className="text-sm space-y-1">
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">Subtotal:</span>
                        <span>${order.total.toFixed(2)}</span>
                    </div>
                     <div className="flex justify-between">
                        <span className="text-muted-foreground">Shipping:</span>
                        <span>$0.00</span>
                    </div>
                     <div className="flex justify-between font-bold">
                        <span>Total:</span>
                        <span>${order.total.toFixed(2)}</span>
                    </div>
                </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
            <CardTitle>Items in this Order</CardTitle>
        </CardHeader>
        <CardContent>
            <ul className="divide-y">
                {order.items.map((item, index) => {
                    const product = products.find(p => p.id === item.productId);
                    if (!product) return null;
                    const image = PlaceHolderImages.find(p => p.id === product.imageId);
                    return (
                        <li key={index} className="flex items-center gap-4 py-4">
                            <div className="relative h-20 w-20 rounded-md overflow-hidden flex-shrink-0">
                                {image && <Image src={image.imageUrl} alt={product.name} fill className="object-cover" data-ai-hint={image.imageHint}/>}
                            </div>
                            <div className="flex-grow">
                                <Link href={`/products/${product.slug}`} className="font-bold hover:underline">{product.name}</Link>
                                <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                            </div>
                            <div className="font-semibold text-right">
                                ${(item.price * item.quantity).toFixed(2)}
                            </div>
                        </li>
                    )
                })}
            </ul>
        </CardContent>
      </Card>
    </div>
  );
}
