import { Menu, ShoppingCart, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CartDrawer } from "@/components/CartDrawer";
import { Link } from "react-router-dom";
import { NavLink } from "@/components/NavLink";

export const Navigation = () => {
  return <nav className="bg-primary text-primary-foreground py-4 px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold tracking-wider">Stepwelly</Link>
        
        <div className="hidden md:flex items-center gap-6">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/products">Products</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </div>
        
        <div className="flex items-center gap-2">
          <CartDrawer />
        </div>
      </div>
    </nav>;
};