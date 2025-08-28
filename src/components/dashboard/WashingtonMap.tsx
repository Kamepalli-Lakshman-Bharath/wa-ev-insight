import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const countyData = [
  { name: 'King County', vehicles: 89420, percentage: 48.4 },
  { name: 'Snohomish County', vehicles: 23180, percentage: 12.6 },
  { name: 'Pierce County', vehicles: 18560, percentage: 10.1 },
  { name: 'Kitsap County', vehicles: 8940, percentage: 4.8 },
  { name: 'Thurston County', vehicles: 7320, percentage: 4.0 },
];

export function WashingtonMap() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Map Visualization */}
      <Card className="lg:col-span-2 bg-gradient-to-br from-card to-card/90 border-0 shadow-[var(--shadow-card)]">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">EV Distribution Across Washington State</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-80 flex items-center justify-center bg-gradient-to-br from-muted/30 to-muted/10 rounded-lg">
            {/* SVG Map of Washington State */}
            <svg 
              viewBox="0 0 400 240" 
              className="w-full h-full max-w-md"
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Washington State outline */}
              <path
                d="M50 80 L120 60 L180 70 L220 50 L280 45 L350 55 L380 80 L370 120 L350 150 L320 170 L280 180 L240 185 L200 180 L160 175 L120 170 L80 160 L50 140 Z"
                fill="hsl(var(--primary))"
                fillOpacity="0.1"
                stroke="hsl(var(--primary))"
                strokeWidth="2"
              />
              
              {/* King County (Seattle area) - highest concentration */}
              <circle 
                cx="140" 
                cy="100" 
                r="25" 
                fill="hsl(var(--primary))" 
                fillOpacity="0.8"
                className="animate-pulse"
              />
              <text x="140" y="105" textAnchor="middle" className="fill-primary-foreground text-xs font-semibold">
                King
              </text>
              
              {/* Snohomish County */}
              <circle cx="160" cy="80" r="15" fill="hsl(var(--accent))" fillOpacity="0.7" />
              <text x="160" y="84" textAnchor="middle" className="fill-accent-foreground text-xs">
                Snohomish
              </text>
              
              {/* Pierce County */}
              <circle cx="130" cy="130" r="12" fill="hsl(var(--accent))" fillOpacity="0.6" />
              <text x="130" y="134" textAnchor="middle" className="fill-accent-foreground text-xs">
                Pierce
              </text>
              
              {/* Other counties with smaller circles */}
              <circle cx="100" cy="110" r="8" fill="hsl(var(--primary))" fillOpacity="0.4" />
              <circle cx="120" cy="150" r="6" fill="hsl(var(--primary))" fillOpacity="0.4" />
              <circle cx="250" cy="90" r="8" fill="hsl(var(--accent))" fillOpacity="0.4" />
              <circle cx="300" cy="120" r="6" fill="hsl(var(--accent))" fillOpacity="0.3" />
            </svg>
          </div>
          <div className="mt-4 flex items-center justify-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-primary"></div>
              <span>High Density</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-accent"></div>
              <span>Medium Density</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-primary/40"></div>
              <span>Low Density</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* County Rankings */}
      <Card className="bg-gradient-to-br from-card to-card/90 border-0 shadow-[var(--shadow-card)]">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Top Counties</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {countyData.map((county, index) => (
              <div key={county.name} className="flex items-center justify-between p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground text-xs font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-medium text-sm">{county.name}</p>
                    <p className="text-xs text-muted-foreground">{county.percentage}% of total</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-primary">{county.vehicles.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">vehicles</p>
                </div>
              </div>
            ))}
            
            <div className="pt-3 border-t">
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground">Other Counties</span>
                <span className="font-medium">37,112 vehicles</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
