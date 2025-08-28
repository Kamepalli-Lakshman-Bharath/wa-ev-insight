import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { TrendingUp, TrendingDown, AlertTriangle, CheckCircle, Target, Zap } from "lucide-react";

const keyInsights = [
  {
    title: "EV Adoption Acceleration",
    description: "Washington State is experiencing exponential EV growth with 549% increase since 2018",
    impact: "high",
    trend: "positive",
    metrics: [
      { label: "2023 Growth Rate", value: "62.7%", change: "+18.7%" },
      { label: "Market Penetration", value: "4.2%", change: "+1.8%" },
      { label: "Monthly New Registrations", value: "15,420", change: "+12.5%" }
    ],
    recommendations: [
      "Prepare infrastructure for continued exponential growth",
      "Focus on rural area adoption programs",
      "Expand charging network capacity"
    ]
  },
  {
    title: "BEV Market Dominance",
    description: "Battery Electric Vehicles dominate with 78.4% market share, showing stronger growth than PHEVs",
    impact: "high",
    trend: "positive",
    metrics: [
      { label: "BEV vs PHEV Ratio", value: "3.6:1", change: "+0.3" },
      { label: "BEV Average Range", value: "290 mi", change: "+15 mi" },
      { label: "Range Improvement", value: "8.1%", change: "YoY" }
    ],
    recommendations: [
      "Focus incentives on BEV technology",
      "Reduce PHEV specific programs",
      "Promote long-range BEV adoption"
    ]
  },
  {
    title: "Geographic Concentration Risk",
    description: "48.5% of EVs are concentrated in King County, creating infrastructure and equity challenges",
    impact: "medium",
    trend: "neutral",
    metrics: [
      { label: "King County Share", value: "48.5%", change: "+1.2%" },
      { label: "Top 3 Counties", value: "71.2%", change: "+2.1%" },
      { label: "Rural Adoption", value: "8.3%", change: "+0.4%" }
    ],
    recommendations: [
      "Incentivize rural EV adoption",
      "Expand charging infrastructure outside urban centers",
      "Create regional equity programs"
    ]
  },
  {
    title: "CAFV Eligibility Concerns",
    description: "CAFV eligibility decreasing due to price caps, potentially slowing adoption in premium segments",
    impact: "medium",
    trend: "negative",
    metrics: [
      { label: "Current Eligibility", value: "89.3%", change: "-2.1%" },
      { label: "Price Cap Impact", value: "12.4%", change: "affected" },
      { label: "Premium Models", value: "15.9%", change: "at risk" }
    ],
    recommendations: [
      "Review CAFV price thresholds",
      "Consider performance-based incentives",
      "Focus on mid-range vehicle incentives"
    ]
  },
  {
    title: "Tesla Market Diversification",
    description: "Tesla's market share declining (42.8%, -1.5%) as competition increases, indicating healthy market maturation",
    impact: "low",
    trend: "positive",
    metrics: [
      { label: "Tesla Share", value: "42.8%", change: "-1.5%" },
      { label: "Competitor Growth", value: "57.2%", change: "+8.3%" },
      { label: "Brand Diversity", value: "25+", change: "brands" }
    ],
    recommendations: [
      "Monitor competitive landscape",
      "Ensure brand-agnostic policies",
      "Support emerging manufacturers"
    ]
  },
  {
    title: "Price Accessibility Improving",
    description: "Average MSRP declining (-3.8%) while range increases, making EVs more accessible to mainstream buyers",
    impact: "high",
    trend: "positive",
    metrics: [
      { label: "Average MSRP", value: "$52,400", change: "-3.8%" },
      { label: "Sub-$50k Options", value: "38.2%", change: "+12.5%" },
      { label: "Value Proposition", value: "↑", change: "improving" }
    ],
    recommendations: [
      "Promote affordable EV options",
      "Support used EV market development",
      "Create financing programs for lower-income buyers"
    ]
  }
];

const getImpactColor = (impact: string) => {
  switch (impact) {
    case 'high': return 'bg-destructive/10 text-destructive border-destructive/20';
    case 'medium': return 'bg-orange-500/10 text-orange-600 border-orange-500/20';
    case 'low': return 'bg-accent/10 text-accent border-accent/20';
    default: return 'bg-muted/10 text-muted-foreground border-muted/20';
  }
};

const getTrendIcon = (trend: string) => {
  switch (trend) {
    case 'positive': return <TrendingUp className="h-4 w-4 text-accent" />;
    case 'negative': return <TrendingDown className="h-4 w-4 text-destructive" />;
    default: return <Target className="h-4 w-4 text-muted-foreground" />;
  }
};

export function AnalyticsInsights() {
  return (
    <div className="space-y-6">
      {/* Executive Summary */}
      <Card className="bg-gradient-to-br from-card to-card/90 border-0 shadow-[var(--shadow-card)]">
        <CardHeader>
          <CardTitle className="text-xl font-bold flex items-center gap-2">
            <Zap className="h-5 w-5 text-primary" />
            Executive Analytics Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="text-center p-4 rounded-lg bg-primary/5">
              <div className="text-2xl font-bold text-primary">549%</div>
              <div className="text-sm text-muted-foreground">Growth Since 2018</div>
            </div>
            <div className="text-center p-4 rounded-lg bg-accent/5">
              <div className="text-2xl font-bold text-accent">78.4%</div>
              <div className="text-sm text-muted-foreground">BEV Market Share</div>
            </div>
            <div className="text-center p-4 rounded-lg bg-orange-500/5">
              <div className="text-2xl font-bold text-orange-600">48.5%</div>
              <div className="text-sm text-muted-foreground">King County Concentration</div>
            </div>
            <div className="text-center p-4 rounded-lg bg-destructive/5">
              <div className="text-2xl font-bold text-destructive">-2.1%</div>
              <div className="text-sm text-muted-foreground">CAFV Eligibility Decline</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Detailed Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {keyInsights.map((insight, index) => (
          <Card key={index} className="bg-gradient-to-br from-card to-card/90 border-0 shadow-[var(--shadow-card)] hover:shadow-lg transition-all duration-300">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <CardTitle className="text-lg font-semibold flex items-center gap-2">
                    {getTrendIcon(insight.trend)}
                    {insight.title}
                  </CardTitle>
                  <Badge className={getImpactColor(insight.impact)}>
                    {insight.impact.toUpperCase()} IMPACT
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground leading-relaxed">
                {insight.description}
              </p>
              
              {/* Key Metrics */}
              <div className="space-y-2">
                <h4 className="text-sm font-semibold text-foreground">Key Metrics</h4>
                <div className="space-y-2">
                  {insight.metrics.map((metric, idx) => (
                    <div key={idx} className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">{metric.label}</span>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{metric.value}</span>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          metric.change.startsWith('+') ? 'bg-accent/10 text-accent' :
                          metric.change.startsWith('-') ? 'bg-destructive/10 text-destructive' :
                          'bg-muted/10 text-muted-foreground'
                        }`}>
                          {metric.change}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Recommendations */}
              <div className="space-y-2">
                <h4 className="text-sm font-semibold text-foreground flex items-center gap-1">
                  <CheckCircle className="h-3 w-3" />
                  Strategic Recommendations
                </h4>
                <ul className="space-y-1">
                  {insight.recommendations.map((rec, idx) => (
                    <li key={idx} className="text-xs text-muted-foreground flex items-start gap-2">
                      <div className="w-1 h-1 rounded-full bg-primary mt-2 flex-shrink-0" />
                      {rec}
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}