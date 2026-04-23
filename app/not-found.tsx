import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center px-6">
      <section className="max-w-xl space-y-4 text-center">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">404</p>
        <h1 className="font-serif text-4xl font-semibold">Page Not Found</h1>
        <p className="text-muted-foreground">
          The page you are looking for does not exist or may have been moved.
        </p>
        <Button asChild className="bg-primary-900 hover:bg-primary-800">
          <Link href="/">Return to Homepage</Link>
        </Button>
      </section>
    </main>
  );
}
