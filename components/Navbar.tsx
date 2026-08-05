import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between border-b border-white/10 px-8 py-5">
      <div className="text-2xl font-bold text-white">
        Aura-OS
      </div>

      <div className="flex items-center gap-4">
        <Button variant="ghost">Features</Button>
        <Button variant="ghost">Pricing</Button>
        <Button variant="ghost">Contact</Button>
        <Link href="/login">
  <Button>Login</Button>
</Link>
      </div>
    </nav>
  );
}