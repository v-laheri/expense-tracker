import { Button } from "@/components/ui/ui/button";
import { Input } from "@/components/ui/ui/input";

export default function Login() {
  return (
    <div className="flex items-center justify-center h-screen bg-gray-50">
      <div className="p-8 rounded-2xl shadow-xl bg-white w-96">
        <h1 className="text-2xl font-bold mb-6 text-center">Login</h1>
        <Input type="email" placeholder="Email" className="mb-4" />
        <Input type="password" placeholder="Password" className="mb-6" />
        <Button className="w-full">Login</Button>
      </div>
    </div>
  );
}
