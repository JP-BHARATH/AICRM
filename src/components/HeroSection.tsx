import { ArrowRight, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeroSectionProps {
  onGetStarted: () => void;
}

const HeroSection = ({ onGetStarted }: HeroSectionProps) => {
  return (
    <section className="relative min-h-screen hero-gradient flex items-center justify-center overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '-3s' }} />
      </div>

      <div className="container relative z-10 px-6 py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="animate-fade-up inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border mb-8">
            <Zap className="w-4 h-4 text-primary" />
            <span className="text-sm text-muted-foreground">AI-First CRM for Growing Businesses</span>
          </div>

          {/* Headline */}
          <h1 className="animate-fade-up-delay text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            <span className="text-foreground">Stop guessing.</span>
            <br />
            <span className="text-foreground">Know exactly </span>
            <span className="text-foreground">who to contact</span>
            <span className="text-foreground">, what to say, and when to close.</span>
          </h1>

          {/* Subheadline */}
          <p className="animate-fade-up-delay-2 text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-10">
            Your AI assistant analyzes your customer data and tells you the next best action. No more spreadsheet chaos. No more lost deals.
          </p>

          {/* CTA */}
          <div className="animate-fade-up-delay-2 flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="xl" onClick={onGetStarted}>
              Get Early Access
              <ArrowRight className="w-5 h-5" />
            </Button>
          </div>

          {/* Trust indicator */}
          <p className="animate-fade-up-delay-2 text-sm text-muted-foreground mt-8">
            Join 500+ SMEs already on the waitlist • No credit card required
          </p>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;
