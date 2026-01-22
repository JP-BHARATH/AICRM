import { Brain, Target, MessageSquare, TrendingUp } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI That Actually Understands Your Business",
    description: "Our AI reads every email, call note, and deal update. It knows who's ready to buy, who needs attention, and who's about to churn."
  },
  {
    icon: Target,
    title: "Daily Priority List, Zero Guesswork",
    description: "Every morning, get a clear list: 'Call Sarah at Acme Corp—she's 80% likely to close if you offer Q1 pricing.' That's it. Act on it."
  },
  {
    icon: MessageSquare,
    title: "Perfect Follow-up Timing",
    description: "'John opened your proposal 3 times today. Call him now.' The AI tells you exactly when your prospects are engaged."
  },
  {
    icon: TrendingUp,
    title: "Revenue Insights, Not Just Data",
    description: "'Your average deal closes in 23 days. Lisa's deals take 45. Here's why.' Understand patterns that actually grow revenue."
  }
];

const SolutionSection = () => {
  return (
    <section className="py-24 md:py-32 bg-secondary/30">
      <div className="container px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            A CRM that tells you{" "}
            <span className="text-3xl md:text-4xl font-bold mb-6">exactly what to do next.</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Stop drowning in data. ClarityAI analyzes your customer relationships 
            and delivers clear, actionable recommendations every single day.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative p-8 rounded-xl bg-card border border-border hover:border-primary/30 transition-all duration-300"
            >
              {/* Glow effect on hover */}
              <div className="absolute inset-0 rounded-xl bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity blur-xl" />
              
              <div className="relative">
                <div className="inline-flex p-3 rounded-lg bg-primary/10 text-primary mb-4">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-foreground">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Example callout */}
        <div className="mt-16 max-w-3xl mx-auto">
          <div className="p-6 rounded-xl bg-primary/10 border border-primary/20">
            <p className="text-center text-lg">
              <span className="text-primary font-semibold">"Sarah from TechCorp hasn't responded in 8 days.</span>
              <span className="text-foreground"> Based on her engagement pattern, send a case study about ROI. She responds 3x more to value-focused content."</span>
            </p>
            <p className="text-center text-sm text-muted-foreground mt-3">
              — Real recommendation from ClarityAI
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;
