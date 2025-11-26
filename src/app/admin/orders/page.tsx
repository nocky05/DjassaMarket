import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/utils";

export default function OrdersPage() {
  const orders = [
    { id: "CMD001", customer: "Liam Johnson", date: "2023-06-23", status: "Livré", total: 250.00 },
    { id: "CMD002", customer: "Olivia Smith", date: "2023-06-24", status: "En attente", total: 150.00 },
    { id: "CMD003", customer: "Noah Williams", date: "2023-06-25", status: "Annulé", total: 350.00 },
    { id: "CMD004", customer: "Emma Brown", date: "2023-06-26", status: "Livré", total: 450.00 },
  ];

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Commandes</h1>
      <Card>
        <CardHeader>
          <CardTitle>Gestion des commandes</CardTitle>
          <CardDescription>Consultez et gérez toutes les commandes passées sur votre boutique.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID Commande</TableHead>
                <TableHead>Client</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead className="text-right">Total</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">{order.id}</TableCell>
                  <TableCell>{order.customer}</TableCell>
                  <TableCell>{order.date}</TableCell>
                  <TableCell>
                    <Badge variant={order.status === 'Livré' ? 'default' : order.status === 'En attente' ? 'secondary' : 'destructive'}>
                      {order.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">{formatCurrency(order.total)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
