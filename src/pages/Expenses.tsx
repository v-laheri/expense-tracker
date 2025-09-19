import { Card, CardContent } from "@/components/ui/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/ui/table";
import { Button } from "@/components/ui/ui/button";

const dummyExpenses = [
  { id: 1, category: "Food", amount: 250, date: "2025-09-10" },
  { id: 2, category: "Travel", amount: 500, date: "2025-09-12" },
  { id: 3, category: "Shopping", amount: 800, date: "2025-09-15" },
];

export default function Expenses() {
  return (
    <div className="p-6">
      <Card>
        <CardContent>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">Expenses</h2>
            <Button>Add Expense</Button>
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Category</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {dummyExpenses.map((exp) => (
                <TableRow key={exp.id}>
                  <TableCell>{exp.category}</TableCell>
                  <TableCell>${exp.amount}</TableCell>
                  <TableCell>{exp.date}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
