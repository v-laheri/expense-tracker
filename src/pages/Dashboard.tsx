import { Card, CardContent } from "@/components/ui/ui/card";

export default function Dashboard() {
  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card>
        <CardContent className="p-6">
          <h2 className="text-xl font-bold">Total Spending</h2>
          <p className="text-2xl mt-2">$1200</p>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-6">
          <h2 className="text-xl font-bold">Active Subscriptions</h2>
          <p className="text-2xl mt-2">5</p>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-6">
          <h2 className="text-xl font-bold">Upcoming Renewals</h2>
          <p className="text-2xl mt-2">2</p>
        </CardContent>
      </Card>
    </div>
  );
}
