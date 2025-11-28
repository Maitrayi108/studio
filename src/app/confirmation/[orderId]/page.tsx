import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

type ConfirmationPageProps = {
    params: {
        orderId: string;
    }
}

export default function ConfirmationPage({ params }: ConfirmationPageProps) {
  return (
    <div className="container mx-auto px-4 py-16 md:py-24 flex items-center justify-center">
      <Card className="max-w-lg w-full text-center">
        <CardHeader>
            <div className="mx-auto w-fit bg-primary/10 p-4 rounded-full mb-4">
                <CheckCircle2 className="h-12 w-12 text-primary" />
            </div>
            <CardTitle className="text-3xl font-headline">Thank you for your order!</CardTitle>
            <CardDescription className="text-lg">Your order is confirmed.</CardDescription>
        </CardHeader>
        <CardContent>
            <p className="text-muted-foreground">
                Your order ID is <span className="font-bold text-foreground">{params.orderId}</span>. 
                We've sent a confirmation email to you and will notify you once your items have shipped.
            </p>
            <div className="mt-8 flex justify-center gap-4">
                <Button asChild>
                    <Link href="/">Continue Shopping</Link>
                </Button>
                <Button variant="outline" asChild>
                    <Link href="/profile/orders">View My Orders</Link>
                </Button>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
