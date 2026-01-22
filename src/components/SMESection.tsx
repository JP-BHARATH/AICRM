import { Rocket, Settings, DollarSign, HeartHandshake } from "lucide-react";

const benefits = [
  {
    icon: Rocket,
    title: "5-Minute Setup",
    description: "Import your contacts, connect your email, and you're live. No consultants, no training sessions, no IT department needed."
  },
  {
    icon: Settings,
    title: "Works With What You Have",
    description: "Gmail, Outlook, your existing spreadsheets—we integrate with tools you already use. No need to change how you work."
  },
  {
    icon: DollarSign,
    title: "Priced for Real Businesses",
    description: "Enterprise CRMs charge $150/user/month. We believe SMEs deserve powerful tools at fair prices. Simple as that."
  },
  {
    icon: HeartHandshake,
    title: "Built By SME Owners",
    description: "We've run small businesses. We know you need results, not reports. Every feature exists to help you close more deals, faster."
  }
];

const SMESection = () => {
  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="container px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Built for teams of 5-50.{" "}
            <span className="text-3xl md:text-4xl font-bold mb-6">Not Fortune 500.</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            We're not trying to be Salesforce. We're building the CRM that 
            actually helps small and mid-sized teams sell more without the complexity.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-xl border border-border hover:border-primary/30 transition-all duration-300 group"
            >
              <div className="inline-flex p-4 rounded-full bg-secondary mb-4 group-hover:bg-primary/10 transition-colors">
                <benefit.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-foreground">
                {benefit.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SMESection;
