'use client';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Search, ShoppingCart, Heart, User, Menu } from 'lucide-react';
import Logo from '@/components/logo';
import { VisuallyHidden } from '@radix-ui/react-visually-hidden';

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2">
            <Logo />
          </Link>
          <nav className="hidden md:flex items-center gap-4 text-sm font-medium">
            <Link href="/" className="text-muted-foreground transition-colors hover:text-foreground">Accueil</Link>
            <Link href="/mode" className="text-muted-foreground transition-colors hover:text-foreground">Mode</Link>
            <Link href="/jardin" className="text-muted-foreground transition-colors hover:text-foreground">Jardin</Link>
            <Link href="/jouets" className="text-muted-foreground transition-colors hover:text-foreground">Jouets</Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:block relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Rechercher des produits..." className="pl-9" />
          </div>

          <Button variant="ghost" size="icon" asChild>
            <Link href="/wishlist">
              <Heart className="h-5 w-5" />
              <span className="sr-only">Liste de souhaits</span>
            </Link>
          </Button>

          <Button variant="ghost" size="icon" asChild>
            <Link href="/cart">
              <ShoppingCart className="h-5 w-5" />
              <span className="sr-only">Panier</span>
            </Link>
          </Button>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <User className="h-5 w-5" />
                <span className="sr-only">Compte utilisateur</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Mon Compte</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild><Link href="/account">Profil</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link href="#">Commandes</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link href="/admin">Admin</Link></DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild><Link href="/login">Connexion</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link href="/signup">S'inscrire</Link></DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Ouvrir le menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <SheetTitle><VisuallyHidden>Menu principal</VisuallyHidden></SheetTitle>
              <nav className="grid gap-6 text-lg font-medium mt-8">
                <Link href="/" className="flex items-center gap-2 text-lg font-semibold">
                  <Logo />
                </Link>
                <Link href="/" className="hover:text-foreground">Accueil</Link>
                <Link href="/mode" className="text-muted-foreground hover:text-foreground">Mode</Link>
                <Link href="/jardin" className="text-muted-foreground hover:text-foreground">Jardin</Link>
                <Link href="/jouets" className="text-muted-foreground hover:text-foreground">Jouets</Link>
                <div className="relative mt-4">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Rechercher des produits..." className="pl-9" />
                </div>
              </nav>
            </SheetContent>
          </Sheet>

        </div>
      </div>
    </header>
  );
};

export default Header;
