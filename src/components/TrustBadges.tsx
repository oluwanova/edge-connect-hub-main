///edge-connect-hub-main\src\components\TrustBadges.tsx
import { Shield, Users, MapPin, CreditCard } from "lucide-react";

const trustBadges = [
  {
    icon: CreditCard,
    title: "No Online Payments",
    description: "Physical verification prevents scams",
  },
  {
    icon: Shield,
    title: "Site Survey Required",
    description: "We verify before any installation",
  },
  {
    icon: Users,
    title: "Community-Driven",
    description: "Transparent, hostel-led campaigns",
  },
  {
    icon: MapPin,
    title: "Cluster Priority",
    description: "Nearby hostels get installed faster",
  },
];

export function TrustBadges() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
      {trustBadges.map((badge, index) => (
        <div
          key={index}
          className="group relative p-6 rounded-xl bg-card/30 backdrop-blur border border-border/30 hover:border-primary/30 transition-all duration-300 hover:bg-card/50"
        >
          <div className="flex flex-col items-center text-center gap-3">
            <div className="p-3 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
              <badge.icon className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-sm md:text-base">{badge.title}</h3>
              <p className="text-xs md:text-sm text-muted-foreground mt-1">
                {badge.description}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
