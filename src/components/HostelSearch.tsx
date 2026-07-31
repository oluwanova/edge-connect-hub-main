///edge-connect-hub-main\src\components\HostelSearch.tsx
import { useState } from "react";
import { Search, MapPin, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// Mock data for hostels
const mockHostels = [
  { id: 1, name: "Moremi Hall", school: "UNILAG", progress: 85, members: 34, target: 40 },
  { id: 2, name: "Fagunwa Hall", school: "UNILAG", progress: 62, members: 25, target: 40 },
  { id: 3, name: "New Hall", school: "Babcock", progress: 45, members: 18, target: 40 },
  { id: 4, name: "ETF Hall", school: "UNILAG", progress: 92, members: 37, target: 40 },
  { id: 5, name: "Unity Hall", school: "UI", progress: 30, members: 12, target: 40 },
];

export function HostelSearch() {
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const filteredHostels = query.length > 0
    ? mockHostels.filter(
        (h) =>
          h.name.toLowerCase().includes(query.toLowerCase()) ||
          h.school.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          variant="search"
          placeholder="Search your hostel or university..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setTimeout(() => setIsFocused(false), 200)}
          className="pl-14 pr-32 rounded-xl"
        />
        <Button 
          variant="gold" 
          size="lg"
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg"
        >
          Search
        </Button>
      </div>

      {/* Search Results Dropdown */}
      {isFocused && (
        <Card variant="glass" className="absolute top-full mt-2 w-full z-50 overflow-hidden">
          {filteredHostels.length > 0 ? (
            <div className="divide-y divide-border/50">
              {filteredHostels.map((hostel) => (
                <button
                  key={hostel.id}
                  className="w-full p-4 flex items-center justify-between hover:bg-accent/50 transition-colors text-left"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold">{hostel.name}</p>
                      <p className="text-sm text-muted-foreground">{hostel.school}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant={hostel.progress >= 75 ? "gold" : "status"}>
                      {hostel.progress}% Complete
                    </Badge>
                    <ArrowRight className="h-4 w-4 text-muted-foreground" />
                  </div>
                </button>
              ))}
            </div>
          ) : query.length > 0 ? (
            <div className="p-6 text-center">
              <p className="text-muted-foreground mb-4">No hostel found for "{query}"</p>
              <Button variant="gold">
                <MapPin className="h-4 w-4 mr-2" />
                Start a Campaign for Your Hostel
              </Button>
            </div>
          ) : (
            <div className="p-6">
              <p className="text-sm text-muted-foreground text-center">
                Start typing to search for your hostel or university
              </p>
            </div>
          )}
        </Card>
      )}
    </div>
  );
}
