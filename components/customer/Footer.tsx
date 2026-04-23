import Link from 'next/link';
import Image from 'next/image';
import { Globe, X, Mail, Phone, MapPin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-stone-50 border-t">
      <div className="container py-16">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 md:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <Image 
                src="/Images/Vertical.png" 
                alt="The Book Shelf" 
                width={120} 
                height={120} 
                className="h-24 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Curating the finest selection of books for the discerning reader. 
              Minimalist design, direct storytelling.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="text-muted-foreground hover:text-primary-900 transition-colors">
                <Globe size={20} />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary-900 transition-colors">
                <X size={20} />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary-900 transition-colors">
                <Mail size={20} />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/catalogue" className="hover:text-primary-900 transition-colors">Browse Books</Link></li>
              <li><Link href="/catalogue?featured=true" className="hover:text-primary-900 transition-colors">Featured</Link></li>
              <li><Link href="/catalogue?bestseller=true" className="hover:text-primary-900 transition-colors">Best Sellers</Link></li>
              <li><Link href="/about" className="hover:text-primary-900 transition-colors">About Us</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider">Customer Service</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/contact" className="hover:text-primary-900 transition-colors">Contact Us</Link></li>
              <li><Link href="/shipping" className="hover:text-primary-900 transition-colors">Shipping Info</Link></li>
              <li><Link href="/returns" className="hover:text-primary-900 transition-colors">Returns & Exchanges</Link></li>
              <li><Link href="/faq" className="hover:text-primary-900 transition-colors">FAQs</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider">Contact Us</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="shrink-0 mt-0.5" />
                <span>123 Dhaka Ave, Gulshan 1, Dhaka 1212, Bangladesh</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="shrink-0" />
                <span>+880 1711-112222</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="shrink-0" />
                <span>hello@thebookshelf.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} The Book Shelf. All rights reserved.</p>
          <div className="flex space-x-6">
            <Link href="/privacy" className="hover:text-primary-900">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-primary-900">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
