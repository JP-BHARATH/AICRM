import { AlertCircle, Clock, TrendingDown, Users } from "lucide-react";

const problems = [
  {
    icon: AlertCircle,
    title: "Too Many Contacts, Zero Clarity",
    description: "Your CRM has hundreds of leads but you don't know which ones actually matter. You're guessing who to call first."
  },
  {
    icon: Clock,
    title: "Hours Lost on Manual Follow-ups",
    description: "You spend more time updating spreadsheets than actually talking to customers. Every day feels like admin work."
  },
  {
    icon: TrendingDown,
    title: "Deals Slip Through the Cracks",
    description: "Hot leads go cold because no one reminded you to follow up. That proposal you sent last week? Still waiting for a response."
  },
  {
    icon: Users,
    title: "Your Team Works in Silos",
    description: "Sales doesn't know what support discussed. Support doesn't know about the upsell opportunity. Everyone's in the dark."
  }
];

const ProblemSection = () => {
  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="container px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Traditional CRMs weren't built for{" "}
            <span className="text-3xl md:text-4xl font-bold mb-6">small teams.</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            They were built for enterprises with dedicated admins and consultants. 
            For SMEs, they create more problems than they solve.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="group p-6 rounded-xl card-gradient border border-border hover:border-primary/30 transition-all duration-300 card-shadow"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-destructive/10 text-destructive group-hover:bg-destructive/20 transition-colors">
                  <problem.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2 text-foreground">
                    {problem.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {problem.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
