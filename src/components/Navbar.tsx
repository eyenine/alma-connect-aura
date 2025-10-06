import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Users, Search, Bell, User } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="h-10 w-10 rounded-lg bg-gradient-primary flex items-center justify-center shadow-md group-hover:shadow-glow transition-all duration-300">
            <Users className="h-6 w-6 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            AlmaConnect
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link to="/feed" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Feed
          </Link>
          <Link to="/jobs" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Jobs
          </Link>
          <Link to="/events" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Events
          </Link>
          <Link to="/groups" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Groups
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" className="relative">
            <Search className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="h-5 w-5" />
            <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-accent rounded-full" />
          </Button>
          <Button variant="ghost" size="icon">
            <User className="h-5 w-5" />
          </Button>
          <Button asChild variant="gradient" size="sm" className="hidden md:flex">
            <Link to="/login">Sign In</Link>
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
