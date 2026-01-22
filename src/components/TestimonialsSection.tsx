import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Founder",
    company: "Bloom Marketing Agency",
    quote: "I went from drowning in spreadsheets to closing 40% more deals. ClarityAI tells me exactly who's ready to buy—no more guessing games.",
    avatar: "SC",
  },
  {
    name: "Marcus Thompson",
    role: "Sales Director",
    company: "TechFlow Solutions",
    quote: "Our 5-person sales team now outperforms competitors with 20+ reps. The AI prioritization is like having a senior sales strategist on call 24/7.",
    avatar: "MT",
  },
  {
    name: "Elena Rodriguez",
    role: "CEO",
    company: "GreenPath Consulting",
    quote: "Setup took 10 minutes. Within a week, we recovered 3 deals we thought were dead. The ROI paid for itself in the first month.",
    avatar: "ER",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-20 md:py-28 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12 md:mb-16">
          <p className="text-primary font-semibold mb-3 tracking-wide uppercase text-sm">
            Early Access Results
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            SMEs are already winning
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real results from founders and sales leaders who joined our beta program.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index} 
              className="bg-card border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
            >
              <CardContent className="p-6 md:p-8">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className="w-4 h-4 fill-primary text-primary" 
                    />
                  ))}
                </div>
                
                <blockquote className="text-foreground mb-6 leading-relaxed">
                  "{testimonial.quote}"
                </blockquote>
                
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-primary font-semibold text-sm">
                      {testimonial.avatar}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm">
                      {testimonial.name}
                    </p>
                    <p className="text-muted-foreground text-sm">
                      {testimonial.role}, {testimonial.company}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 md:mt-16 flex flex-wrap justify-center gap-8 md:gap-12 text-center">
          <div>
            <p className="text-3xl md:text-4xl font-bold text-primary">40%</p>
            <p className="text-muted-foreground text-sm mt-1">Avg. increase in close rate</p>
          </div>
          <div>
            <p className="text-3xl md:text-4xl font-bold text-primary">5 min</p>
            <p className="text-muted-foreground text-sm mt-1">Average setup time</p>
          </div>
          <div>
            <p className="text-3xl md:text-4xl font-bold text-primary">3x</p>
            <p className="text-muted-foreground text-sm mt-1">Faster lead prioritization</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
