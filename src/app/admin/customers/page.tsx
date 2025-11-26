import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { formatCurrency } from "@/lib/utils";

export default function CustomersPage() {
    const customers = [
        { name: "Olivia Martin", email: "olivia.martin@email.com", totalSpent: 1999.00 },
        { name: "Jackson Lee", email: "jackson.lee@email.com", totalSpent: 39.00 },
        { name: "Isabella Nguyen", email: "isabella.nguyen@email.com", totalSpent: 299.00 },
        { name: "William Kim", email: "will@email.com", totalSpent: 99.00 },
        { name: "Sofia Davis", email: "sofia.davis@email.com", totalSpent: 39.00 },
    ];

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Clients</h1>
      <Card>
        <CardHeader>
          <CardTitle>Gestion des clients</CardTitle>
          <CardDescription>Consultez les informations sur vos clients.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Client</TableHead>
                <TableHead>Email</TableHead>
                <TableHead className="text-right">Total Dépensé</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {customers.map((customer) => (
                <TableRow key={customer.email}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                        <Avatar className="h-9 w-9">
                            <AvatarImage src={`https://i.pravatar.cc/150?u=${customer.email}`} alt="Avatar" />
                            <AvatarFallback>{customer.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div className="font-medium">{customer.name}</div>
                    </div>
                  </TableCell>
                  <TableCell>{customer.email}</TableCell>
                  <TableCell className="text-right">{formatCurrency(customer.totalSpent)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
