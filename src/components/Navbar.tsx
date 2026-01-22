import { Brain } from "lucide-react";
import { Button } from "@/components/ui/button";

interface NavbarProps {
  onGetStarted: () => void;
}

const Navbar = ({ onGetStarted }: NavbarProps) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-primary/10">
              <Brain className="w-5 h-5 text-primary" />
            </div>
            <span className="text-lg font-bold text-foreground">AICRM</span>
          </div>

          {/* CTA */}
          <Button variant="hero" size="sm" onClick={onGetStarted}>
            Get Early Access
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
