import { Menu, ShoppingCart, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CartDrawer } from "@/components/CartDrawer";
import { Link } from "react-router-dom";

export const Navigation = () => {
  return (
    <nav className="bg-primary text-primary-foreground py-4 px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-primary-foreground/10">
          <Menu className="h-6 w-6" />
        </Button>
        
        <Link to="/" className="text-2xl font-bold tracking-wider">
          stepprs.
        </Link>
        
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-primary-foreground/10">
            <User className="h-5 w-5" />
          </Button>
          <CartDrawer />
        </div>
      </div>
    </nav>
  );
};
