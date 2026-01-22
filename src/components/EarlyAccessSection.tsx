import { useState } from "react";
import { ArrowRight, CheckCircle, AlertCircle, Loader2, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { z } from "zod";

const signupSchema = z.object({
  email: z.string().trim().email({ message: "Please enter a valid email address" }).max(255),
  feedback: z.string().max(1000).optional()
});

interface EarlyAccessSectionProps {
  formRef?: React.RefObject<HTMLDivElement | null>;
}

const EarlyAccessSection = ({ formRef }: EarlyAccessSectionProps) => {
  const [email, setEmail] = useState("");
  const [feedback, setFeedback] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    // Validate with zod
    const validation = signupSchema.safeParse({ email, feedback: feedback || undefined });
    if (!validation.success) {
      setStatus("error");
      setErrorMessage(validation.error.errors[0]?.message || "Invalid input");
      return;
    }

    try {
      const { error } = await supabase
        .from("signups")
        .insert({ 
          email: validation.data.email, 
          feedback: validation.data.feedback || null 
        });

      if (error) {
        if (error.code === "23505") {
          setStatus("error");
          setErrorMessage("This email is already on our waitlist!");
        } else {
          throw error;
        }
        return;
      }

      setStatus("success");
      setEmail("");
      setFeedback("");
    } catch (err) {
      console.error("Signup error:", err);
      setStatus("error");
      setErrorMessage("Something went wrong. Please try again.");
    }
  };

  return (
    <section ref={formRef} className="py-24 md:py-32 bg-secondary/30">
      <div className="container px-6">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <Mail className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary font-medium">Limited Early Access</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Get in before the crowd.
            </h2>
            <p className="text-lg text-muted-foreground">
              We're opening ClarityAI to a small group of SMEs first. 
              Get early access, shape the product, and lock in founder pricing forever.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="p-8 rounded-xl card-gradient border border-border card-shadow">
              {status === "success" ? (
                <div className="text-center py-8">
                  <div className="inline-flex p-4 rounded-full bg-green-500/10 text-green-500 mb-4">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">You're on the list!</h3>
                  <p className="text-muted-foreground">
                    We'll be in touch soon with your early access invite.
                  </p>
                </div>
              ) : (
                <>
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                        Work Email <span className="text-primary">*</span>
                      </label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="you@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="h-12 bg-background border-border focus:border-primary"
                        disabled={status === "loading"}
                      />
                    </div>

                    <div>
                      <label htmlFor="feedback" className="block text-sm font-medium text-foreground mb-2">
                        What's your biggest CRM frustration? <span className="text-muted-foreground">(optional)</span>
                      </label>
                      <Textarea
                        id="feedback"
                        placeholder="Tell us what's not working with your current tools..."
                        value={feedback}
                        onChange={(e) => setFeedback(e.target.value)}
                        className="min-h-[100px] bg-background border-border focus:border-primary resize-none"
                        disabled={status === "loading"}
                      />
                    </div>
                  </div>

                  {status === "error" && (
                    <div className="mt-4 p-3 rounded-lg bg-destructive/10 border border-destructive/20 flex items-center gap-2 text-destructive">
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                      <span className="text-sm">{errorMessage}</span>
                    </div>
                  )}

                  <Button
                    type="submit"
                    variant="hero"
                    size="xl"
                    className="w-full mt-6"
                    disabled={status === "loading"}
                  >
                    {status === "loading" ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Joining waitlist...
                      </>
                    ) : (
                      <>
                        Join the Waitlist
                        <ArrowRight className="w-5 h-5" />
                      </>
                    )}
                  </Button>
                </>
              )}
            </div>

            <p className="text-center text-sm text-muted-foreground">
              No spam, ever. We'll only email you about early access and product updates.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default EarlyAccessSection;