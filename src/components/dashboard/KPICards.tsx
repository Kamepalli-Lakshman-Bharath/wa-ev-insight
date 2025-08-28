import { Car, Battery, Gauge, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const kpiData = [
  {
    title: "Total Vehicles",
    value: "184,532",
    change: "+12.5%",
    changeType: "positive" as const,
    icon: Car,
    gradient: "from-primary to-primary/80",
  },
  {
    title: "BEV vs PHEV",
    value: "78% / 22%",
    change: "+5.2%",
    changeType: "positive" as const,
    icon: Battery,
    gradient: "from-accent to-accent/80",
  },
  {
    title: "Average Range",
    value: "267 mi",
    change: "+8.1%",
    changeType: "positive" as const,
    icon: Gauge,
    gradient: "from-blue-500 to-blue-400",
  },
  {
    title: "CAFV Eligible",
    value: "89.3%",
    change: "-2.1%",
    changeType: "negative" as const,
    icon: Award,
    gradient: "from-purple-500 to-purple-400",
  },
];

export function KPICards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {kpiData.map((kpi, index) => (
        <Card 
          key={index} 
          className="relative overflow-hidden border-0 bg-gradient-to-br from-card to-card/90 shadow-[var(--shadow-kpi)] hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
        >
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">{kpi.title}</p>
                <p className="text-2xl font-bold text-foreground">{kpi.value}</p>
                <div className="flex items-center gap-1">
                  <span 
                    className={`text-xs font-medium ${
                      kpi.changeType === 'positive' 
                        ? 'text-accent' 
                        : 'text-destructive'
                    }`}
                  >
                    {kpi.change}
                  </span>
                  <span className="text-xs text-muted-foreground">vs last month</span>
                </div>
              </div>
              
              <div className={`p-3 rounded-xl bg-gradient-to-br ${kpi.gradient} shadow-lg`}>
                <kpi.icon className="h-6 w-6 text-white" />
              </div>
            </div>
            
            {/* Decorative gradient line */}
            <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${kpi.gradient}`} />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}