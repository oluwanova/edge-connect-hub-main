///edge-connect-hub-main\src\components\HowItWorks.tsx
import { FileText, Users, Search, Wifi } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Register Your Hostel",
    description: "Find or add your hostel and complete the readiness questionnaire to validate your interest.",
  },
  {
    number: "02",
    icon: Users,
    title: "Share & Invite",
    description: "Invite hostel mates via WhatsApp, Telegram, or your referral link to join the campaign.",
  },
  {
    number: "03",
    icon: FileText,
    title: "Reach Target",
    description: "Once enough students join and complete questionnaires, we schedule a site survey.",
  },
  {
    number: "04",
    icon: Wifi,
    title: "Get Connected",
    description: "After physical verification and offline payment, unlimited internet Kit is installed.",
  },
];

export function HowItWorks() {
  return (
    <div className="relative">
      {/* Connection line */}
      <div className="hidden md:block absolute top-24 left-[calc(12.5%+24px)] right-[calc(12.5%+24px)] h-0.5 bg-gradient-to-r from-primary/0 via-primary/50 to-primary/0" />
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {steps.map((step, index) => (
          <div
            key={index}
            className="relative group"
          >
            {/* Step number */}
            <div className="flex justify-center mb-6">
              <div className="relative">
                <div className="w-12 h-12 rounded-full bg-gradient-gold flex items-center justify-center text-primary-foreground font-bold text-lg shadow-lg shadow-primary/30 group-hover:scale-110 transition-transform">
                  {step.number}
                </div>
                {/* Pulse ring */}
                <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping" style={{ animationDuration: '2s' }} />
              </div>
            </div>

            {/* Content */}
            <div className="text-center">
              <div className="inline-flex p-3 rounded-xl bg-card/50 backdrop-blur border border-border/30 mb-4 group-hover:border-primary/30 transition-colors">
                <step.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-display font-bold text-lg mb-2">{step.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
