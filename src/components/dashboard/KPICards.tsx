import { Car, Battery, Gauge, Award, TrendingUp, MapPin, DollarSign, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const kpiData = [
  {
    title: "Total EV Registrations",
    value: "184,532",
    change: "+12.5%",
    changeType: "positive" as const,
    icon: Car,
    gradient: "from-primary to-primary/80",
    subtitle: "Active registrations",
    trend: "Monthly growth accelerating",
    details: {
      thisMonth: "15,420",
      lastMonth: "13,750",
      yearToDate: "142,300"
    }
  },
  {
    title: "BEV Dominance",
    value: "78.4%",
    change: "+5.2%",
    changeType: "positive" as const,
    icon: Battery,
    gradient: "from-accent to-accent/80",
    subtitle: "vs 21.6% PHEV",
    trend: "BEV adoption increasing",
    details: {
      bevCount: "144,785",
      phevCount: "39,747",
      ratio: "3.6:1"
    }
  },
  {
    title: "Average Range",
    value: "267 mi",
    change: "+8.1%",
    changeType: "positive" as const,
    icon: Gauge,
    gradient: "from-primary to-accent",
    subtitle: "Electric range",
    trend: "Technology improving",
    details: {
      bevAvg: "290 mi",
      phevAvg: "32 mi",
      topRange: "405 mi"
    }
  },
  {
    title: "CAFV Eligible",
    value: "89.3%",
    change: "-2.1%",
    changeType: "negative" as const,
    icon: Award,
    gradient: "from-accent to-primary",
    subtitle: "Clean fuel eligible",
    trend: "Price caps affecting eligibility",
    details: {
      eligible: "164,750",
      unknown: "12,890",
      ineligible: "6,892"
    }
  },
  {
    title: "King County Share",
    value: "48.5%",
    change: "+1.2%",
    changeType: "positive" as const,
    icon: MapPin,
    gradient: "from-primary/80 to-accent/80",
    subtitle: "Geographic concentration",
    trend: "Urban adoption leading",
    details: {
      kingCounty: "89,518",
      snohomish: "23,180",
      pierce: "18,560"
    }
  },
  {
    title: "Avg MSRP",
    value: "$52,400",
    change: "-3.8%",
    changeType: "positive" as const,
    icon: DollarSign,
    gradient: "from-accent/80 to-primary/80",
    subtitle: "Base MSRP trending down",
    trend: "More affordable options",
    details: {
      bevAvg: "$58,200",
      phevAvg: "$41,800",
      median: "$47,900"
    }
  },
  {
    title: "Tesla Market Share",
    value: "42.8%",
    change: "-1.5%",
    changeType: "negative" as const,
    icon: Zap,
    gradient: "from-primary to-primary/60",
    subtitle: "Market leader",
    trend: "Competition increasing",
    details: {
      tesla: "78,984",
      nextBrand: "BMW (8.2%)",
      others: "47.0%"
    }
  },
  {
    title: "2023 Registrations",
    value: "35.2%",
    change: "+18.7%", 
    changeType: "positive" as const,
    icon: TrendingUp,
    gradient: "from-accent to-accent/60",
    subtitle: "Of total fleet",
    trend: "Rapid recent adoption",
    details: {
      newRegistrations: "64,950",
      vs2022: "41,250",
      vs2021: "28,100"
    }
  }
];

export function KPICards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {kpiData.map((kpi, index) => (
        <Card 
          key={index} 
          className="relative overflow-hidden border-0 bg-gradient-to-br from-card to-card/90 shadow-[var(--shadow-kpi)] hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group cursor-pointer"
        >
          <CardHeader className="pb-2">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <CardTitle className="text-sm font-medium text-muted-foreground">{kpi.title}</CardTitle>
                <p className="text-2xl font-bold text-foreground">{kpi.value}</p>
                <p className="text-xs text-muted-foreground">{kpi.subtitle}</p>
              </div>
              
              <div className={`p-3 rounded-xl bg-gradient-to-br ${kpi.gradient} shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <kpi.icon className="h-5 w-5 text-white" />
              </div>
            </div>
          </CardHeader>
          
          <CardContent className="pt-0">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span 
                  className={`text-xs font-medium flex items-center gap-1 ${
                    kpi.changeType === 'positive' 
                      ? 'text-accent' 
                      : 'text-destructive'
                  }`}
                >
                  <TrendingUp className={`h-3 w-3 ${kpi.changeType === 'negative' ? 'rotate-180' : ''}`} />
                  {kpi.change}
                </span>
                <span className="text-xs text-muted-foreground">vs last period</span>
              </div>
              
              <p className="text-xs text-muted-foreground font-medium">{kpi.trend}</p>
              
              {/* Progress indicator for some metrics */}
              {(kpi.title.includes('BEV') || kpi.title.includes('CAFV') || kpi.title.includes('King')) && (
                <div className="space-y-1">
                  <Progress 
                    value={parseFloat(kpi.value.replace('%', ''))} 
                    className="h-1"
                  />
                </div>
              )}
              
              {/* Key details on hover */}
              <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 pt-1 border-t border-muted/20">
                <div className="grid grid-cols-1 gap-1 text-xs">
                  {Object.entries(kpi.details).map(([key, value]) => (
                    <div key={key} className="flex justify-between">
                      <span className="text-muted-foreground capitalize">{key.replace(/([A-Z])/g, ' $1')}:</span>
                      <span className="font-medium">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Decorative gradient line */}
            <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${kpi.gradient} opacity-60 group-hover:opacity-100 transition-opacity duration-300`} />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}