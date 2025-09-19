import { Avatar, AvatarFallback } from "@/components/ui/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/ui/dropdown-menu";
import { Button } from "@/components/ui/ui/button";

export default function Profile() {
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <Avatar className="h-24 w-24 mb-4">
        <AvatarFallback>VL</AvatarFallback>
      </Avatar>
      <h2 className="text-xl font-bold">Vishwa Laheri</h2>
      <p className="text-gray-600">vishwa@example.com</p>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button className="mt-6">Settings</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>Account</DropdownMenuItem>
          <DropdownMenuItem>Preferences</DropdownMenuItem>
          <DropdownMenuItem className="text-red-500">Logout</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
