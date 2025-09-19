import { Card, CardContent } from "@/components/ui/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/ui/table";
import { Checkbox } from "@/components/ui/ui/checkbox";

const dummySubs = [
  { id: 1, name: "Netflix", cost: 499, renewDate: "2025-09-20", active: true },
  { id: 2, name: "Spotify", cost: 199, renewDate: "2025-09-25", active: true },
  { id: 3, name: "Adobe CC", cost: 2500, renewDate: "2025-09-30", active: false },
];

export default function Subscriptions() {
  return (
    <div className="p-6">
      <Card>
        <CardContent>
          <h2 className="text-xl font-bold mb-4">Subscriptions</h2>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Active</TableHead>
                <TableHead>Service</TableHead>
                <TableHead>Cost</TableHead>
                <TableHead>Renewal Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {dummySubs.map((sub) => (
                <TableRow key={sub.id}>
                  <TableCell><Checkbox checked={sub.active} /></TableCell>
                  <TableCell>{sub.name}</TableCell>
                  <TableCell>₹{sub.cost}</TableCell>
                  <TableCell>{sub.renewDate}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
