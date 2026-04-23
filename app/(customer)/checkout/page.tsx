'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { checkoutSchema, CheckoutSchema } from '@/lib/validators';
import { useCartStore } from '@/stores/cartStore';
import { useAuthStore } from '@/stores/authStore';
import { orderService } from '@/services/orderService';
import { customerService } from '@/services/customerService';
import { formatPrice } from '@/lib/utils';
import { DELIVERY_FEE } from '@/lib/constants';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';
import { ShoppingBag, ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, total, clearCart } = useCartStore();
  const { user } = useAuthStore();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<CheckoutSchema>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      customerInfo: {
        fullName: user?.fullName || '',
        email: user?.email || '',
        phone: user?.phone || '',
        address: user?.address || '',
        city: user?.city || '',
        postalCode: user?.postalCode || '',
      },
      paymentMethod: 'COD',
    },
  });

  const onSubmit = async (values: CheckoutSchema) => {
    if (items.length === 0) {
      toast.error('Your cart is empty');
      return;
    }

    setIsSubmitting(true);
    
    try {
      // 1. If user is logged in, ensure customer exists/updated (already simplified for local storage)
      let customerId = user?.id || 'guest_' + Date.now();
      
      // 2. Create order
      const order = orderService.createOrder({
        customerId,
        customerInfo: values.customerInfo,
        items: items.map(item => ({
          bookId: item.bookId,
          title: item.title,
          price: item.price,
          quantity: item.quantity,
          coverImageUrl: item.coverImageUrl,
        })),
        subtotal: subtotal(),
        deliveryFee: DELIVERY_FEE,
        total: total(),
        paymentMethod: values.paymentMethod,
      });

      if (order) {
        toast.success('Order placed successfully!');
        clearCart();
        router.push(`/order-success?id=${order.id}`);
      } else {
        toast.error('Failed to place order. Please check stock availability.');
      }
    } catch (error) {
      toast.error('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="container py-20 text-center space-y-4">
        <ShoppingBag className="mx-auto h-16 w-16 text-muted-foreground" />
        <h2 className="text-2xl font-bold font-serif">Your cart is empty</h2>
        <Button asChild variant="outline">
          <Link href="/catalogue">Go to Catalogue</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container py-12">
      <Link href="/cart" className="flex items-center text-sm text-muted-foreground hover:text-primary-900 mb-8 transition-colors">
        <ChevronLeft size={16} className="mr-1" /> Back to Cart
      </Link>

      <h1 className="text-4xl font-bold font-serif mb-12">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Shipping Info Form */}
        <div className="space-y-8">
          <h2 className="text-xl font-bold font-serif border-b pb-4">Shipping Information</h2>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="customerInfo.fullName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name</FormLabel>
                    <FormControl>
                      <Input placeholder="John Doe" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="customerInfo.email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email Address</FormLabel>
                      <FormControl>
                        <Input placeholder="john@example.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="customerInfo.phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phone Number</FormLabel>
                      <FormControl>
                        <Input placeholder="01711XXXXXX" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="customerInfo.address"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Street Address</FormLabel>
                    <FormControl>
                      <Input placeholder="123 Street, Apt 4B" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="customerInfo.city"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>City</FormLabel>
                      <FormControl>
                        <Input placeholder="Dhaka" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="customerInfo.postalCode"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Postal Code</FormLabel>
                      <FormControl>
                        <Input placeholder="1212" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="pt-6">
                <h3 className="text-lg font-bold font-serif mb-4">Payment Method</h3>
                <div className="p-4 rounded-lg border border-primary-900 bg-primary-50 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="h-4 w-4 rounded-full border-4 border-primary-900 bg-white"></div>
                    <span className="font-medium">Cash on Delivery (COD)</span>
                  </div>
                  <span className="text-xs text-primary-700 font-bold uppercase">Only Choice</span>
                </div>
              </div>

              <Button type="submit" className="w-full h-12 bg-primary-900 hover:bg-primary-800 text-lg font-bold mt-8" disabled={isSubmitting}>
                {isSubmitting ? 'Processing...' : `Place Order • ${formatPrice(total())}`}
              </Button>
            </form>
          </Form>
        </div>

        {/* Order Summary Side */}
        <div className="space-y-8">
          <div className="bg-stone-50 rounded-2xl border p-8 space-y-6">
            <h2 className="text-xl font-bold font-serif border-b pb-4">Your Order</h2>
            
            <div className="max-h-[400px] overflow-y-auto pr-2 custom-scrollbar space-y-4">
              {items.map((item) => (
                <div key={item.bookId} className="flex gap-4">
                  <div className="relative h-16 w-12 shrink-0 overflow-hidden rounded border bg-white">
                    <Image src={item.coverImageUrl} alt={item.title} fill className="object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold line-clamp-1">{item.title}</p>
                    <p className="text-xs text-muted-foreground">{item.quantity} x {formatPrice(item.price)}</p>
                  </div>
                  <p className="text-sm font-bold">{formatPrice(item.price * item.quantity)}</p>
                </div>
              ))}
            </div>

            <Separator />

            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal())}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Delivery Fee</span>
                <span>{formatPrice(DELIVERY_FEE)}</span>
              </div>
              <Separator />
              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span className="text-primary-900">{formatPrice(total())}</span>
              </div>
            </div>
          </div>

          <div className="p-6 border rounded-2xl border-stone-200 bg-white space-y-4">
            <h3 className="font-bold font-serif">Secure Shopping</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Your personal data will be used to process your order, support your experience throughout this website, and for other purposes described in our privacy policy.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
