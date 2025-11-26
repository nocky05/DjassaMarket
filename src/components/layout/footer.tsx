import Link from 'next/link';
import { Twitter, Facebook, Instagram, Linkedin } from 'lucide-react';
import Logo from '@/components/logo';

const Footer = () => {
  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto py-12 px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <Logo />
            </Link>
            <p className="text-muted-foreground">Votre boutique unique pour trouver tout ce dont vous avez besoin.</p>
            <div className="flex space-x-4">
              <Link href="#" className="text-muted-foreground hover:text-primary"><Twitter /></Link>
              <Link href="#" className="text-muted-foreground hover:text-primary"><Facebook /></Link>
              <Link href="#" className="text-muted-foreground hover:text-primary"><Instagram /></Link>
              <Link href="#" className="text-muted-foreground hover:text-primary"><Linkedin /></Link>
            </div>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Boutique</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="text-muted-foreground hover:text-primary">Accueil</Link></li>
              <li><Link href="/mode" className="text-muted-foreground hover:text-primary">Mode</Link></li>
              <li><Link href="/jardin" className="text-muted-foreground hover:text-primary">Jardin</Link></li>
              <li><Link href="/jouets" className="text-muted-foreground hover:text-primary">Jouets</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">À propos</h3>
            <ul className="space-y-2">
              <li><Link href="#" className="text-muted-foreground hover:text-primary">À propos de nous</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary">Carrières</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary">Presse</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2">
              <li><Link href="#" className="text-muted-foreground hover:text-primary">Contactez-nous</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary">FAQ</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary">Livraison & Retours</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t text-center text-muted-foreground text-sm">
          <p>&copy; {new Date().getFullYear()} MegaBoutique. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
