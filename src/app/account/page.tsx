import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"

export default function AccountPage() {
  return (
    <div className="container mx-auto py-8 px-4 md:px-6">
      <div className="space-y-6">
        <header>
          <h1 className="text-3xl font-bold font-headline">Mon Compte</h1>
          <p className="text-muted-foreground">Gérez les paramètres de votre compte et consultez l'historique de vos commandes.</p>
        </header>
        <Separator />
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-1">
             <nav className="flex flex-col space-y-2">
                <Button variant="ghost" className="justify-start">Profil</Button>
                <Button variant="ghost" className="justify-start">Commandes</Button>
                <Button variant="ghost" className="justify-start">Adresses</Button>
                <Button variant="ghost" className="justify-start">Moyens de paiement</Button>
                <Button variant="destructive" className="justify-start">Se déconnecter</Button>
            </nav>
          </div>
          <div className="md:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Informations du profil</CardTitle>
                <CardDescription>Mettez à jour vos informations personnelles ici.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nom complet</Label>
                  <Input id="name" defaultValue="John Doe" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" defaultValue="john.doe@example.com" />
                </div>
                 <div className="space-y-2">
                  <Label htmlFor="phone">Numéro de téléphone</Label>
                  <Input id="phone" type="tel" defaultValue="+1 (555) 123-4567" />
                </div>
                <Button>Enregistrer les modifications</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
