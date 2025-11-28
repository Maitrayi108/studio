"use client";

import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';
import { addresses } from '@/lib/placeholder-data';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';

const checkoutSchema = z.object({
  addressId: z.string().nonempty({ message: 'Please select a shipping address.' }),
  paymentMethod: z.enum(['card', 'paypal'], { required_error: 'Please select a payment method.' }),
  cardName: z.string().optional(),
  cardNumber: z.string().optional(),
  cardExpiry: z.string().optional(),
  cardCvc: z.string().optional(),
});

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const router = useRouter();

  const form = useForm<z.infer<typeof checkoutSchema>>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      addressId: addresses.find(a => a.isDefault)?.id || '',
      paymentMethod: 'card',
    },
  });

  function onSubmit(data: z.infer<typeof checkoutSchema>) {
    console.log(data);
    const orderId = `ED-${Math.floor(Math.random() * 90000) + 10000}`;
    clearCart();
    router.push(`/confirmation/${orderId}`);
  }

  if (items.length === 0) {
    router.replace('/cart');
    return null;
  }

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <h1 className="text-3xl md:text-4xl font-headline mb-8 text-center">Checkout</h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Shipping Address</CardTitle>
              </CardHeader>
              <CardContent>
                <FormField
                  control={form.control}
                  name="addressId"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="space-y-4">
                          {addresses.map(address => (
                            <Label key={address.id} className="flex items-start gap-4 border rounded-md p-4 has-[:checked]:bg-secondary has-[:checked]:border-primary transition-colors cursor-pointer">
                              <RadioGroupItem value={address.id} />
                              <div>
                                <p className="font-bold">{address.name}</p>
                                <p className="text-sm text-muted-foreground">{address.street}, {address.city}, {address.state} {address.zip}</p>
                              </div>
                            </Label>
                          ))}
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Payment Method</CardTitle>
                <CardDescription>All transactions are secure and encrypted.</CardDescription>
              </CardHeader>
              <CardContent>
                <FormField
                  control={form.control}
                  name="paymentMethod"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="mb-6">
                            <Label className="flex items-center gap-4 border rounded-md p-4 has-[:checked]:bg-secondary has-[:checked]:border-primary transition-colors cursor-pointer">
                                <RadioGroupItem value="card" />
                                <span>Credit Card</span>
                            </Label>
                             <Label className="flex items-center gap-4 border rounded-md p-4 has-[:checked]:bg-secondary has-[:checked]:border-primary transition-colors cursor-pointer">
                                <RadioGroupItem value="paypal" />
                                <span>PayPal</span>
                            </Label>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                {form.watch('paymentMethod') === 'card' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="cardName">Name on Card</Label>
                        <Input id="cardName" placeholder="Jane Doe" {...form.register('cardName')} />
                      </div>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="cardNumber">Card Number</Label>
                        <Input id="cardNumber" placeholder="**** **** **** 1234" {...form.register('cardNumber')} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="cardExpiry">Expiration Date</Label>
                        <Input id="cardExpiry" placeholder="MM/YY" {...form.register('cardExpiry')} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="cardCvc">CVC</Label>
                        <Input id="cardCvc" placeholder="123" {...form.register('cardCvc')} />
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2 text-sm">
                  {items.map(item => (
                    <li key={item.id} className="flex justify-between">
                      <span className="text-muted-foreground">{item.product.name} x {item.quantity}</span>
                      <span>${(item.product.price * item.quantity).toFixed(2)}</span>
                    </li>
                  ))}
                </ul>
                <Separator />
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
              </CardContent>
              <CardFooter>
                <Button type="submit" size="lg" className="w-full">Place Order</Button>
              </CardFooter>
            </Card>
          </div>
        </form>
      </Form>
    </div>
  );
}
