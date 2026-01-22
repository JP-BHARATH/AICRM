import { Brain } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-16 bg-background border-t border-border">
      <div className="container px-6">
        <div className="max-w-4xl mx-auto text-center">
          {/* Closing statement */}
          <p className="text-xl text-primary font-medium mb-12">
            Every deal you lose to confusion is revenue you'll never get back.
          </p>
          <p className="text-xl text-primary font-medium mb-12">
            ClarityAI gives you back the control.
          </p>

          {/* Logo and copyright */}
          <div className="flex flex-col items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-primary/10">
                <Brain className="w-6 h-6 text-primary" />
              </div>
              <span className="text-xl font-bold text-foreground">ClarityAI</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} ClarityAI. Built for growing businesses.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
