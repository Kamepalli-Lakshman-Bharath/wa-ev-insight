import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Area, AreaChart, ScatterChart, Scatter, ComposedChart } from "recharts";

// Enhanced data with more insights
const vehicleTypeData = [
  { name: 'BEV', value: 78.4, count: 144785, avgRange: 290, avgPrice: 58200 },
  { name: 'PHEV', value: 21.6, count: 39747, avgRange: 32, avgPrice: 41800 }
];

const brandMarketShareData = [
  { name: 'Tesla', vehicles: 78984, share: 42.8, avgRange: 320, models: 4 },
  { name: 'BMW', vehicles: 15132, share: 8.2, avgRange: 245, models: 8 },
  { name: 'Nissan', vehicles: 12456, share: 6.7, avgRange: 168, models: 2 },
  { name: 'Ford', vehicles: 11890, share: 6.4, avgRange: 285, models: 3 },
  { name: 'Chevrolet', vehicles: 9870, share: 5.3, avgRange: 259, models: 2 },
  { name: 'Hyundai', vehicles: 8654, share: 4.7, avgRange: 258, models: 3 },
  { name: 'Audi', vehicles: 7234, share: 3.9, avgRange: 222, models: 5 },
  { name: 'Others', vehicles: 40312, share: 21.8, avgRange: 195, models: 25 }
];

const yearlyAdoptionData = [
  { year: '2018', total: 28450, bev: 18200, phev: 10250, cafvEligible: 24180 },
  { year: '2019', total: 39200, bev: 27300, phev: 11900, cafvEligible: 34120 },
  { year: '2020', total: 52100, bev: 37800, phev: 14300, cafvEligible: 46230 },
  { year: '2021', total: 74200, bev: 56100, phev: 18100, cafvEligible: 66890 },
  { year: '2022', total: 113400, bev: 89200, phev: 24200, cafvEligible: 101250 },
  { year: '2023', total: 184532, bev: 144785, phev: 39747, cafvEligible: 164750 }
];

const rangeDistributionData = [
  { range: '0-50', count: 15420, type: 'Mostly PHEV', percentage: 8.4 },
  { range: '51-150', count: 28560, type: 'Mixed', percentage: 15.5 },
  { range: '151-250', count: 42180, type: 'Early BEV', percentage: 22.9 },
  { range: '251-350', count: 68940, type: 'Modern BEV', percentage: 37.4 },
  { range: '351+', count: 29432, type: 'Premium BEV', percentage: 15.9 }
];

const priceRangeAnalysis = [
  { priceRange: '<$30k', count: 18450, avgRange: 145, cafvRate: 85 },
  { priceRange: '$30-50k', count: 52340, avgRange: 225, cafvRate: 92 },
  { priceRange: '$50-70k', count: 68920, avgRange: 295, cafvRate: 88 },
  { priceRange: '$70-100k', count: 32180, avgRange: 315, cafvRate: 78 },
  { priceRange: '$100k+', count: 12642, avgRange: 340, cafvRate: 65 }
];

const COLORS = ['hsl(var(--primary))', 'hsl(var(--accent))', 'hsl(var(--primary)/0.8)', 'hsl(var(--accent)/0.8)', 'hsl(var(--primary)/0.6)', 'hsl(var(--accent)/0.6)', 'hsl(var(--primary)/0.4)', 'hsl(var(--muted-foreground))'];

export function ChartsSection() {
  return (
    <div className="space-y-6">
      {/* Top Row - Key Distributions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {/* Enhanced Vehicle Type Distribution */}
        <Card className="bg-gradient-to-br from-card to-card/90 border-0 shadow-[var(--shadow-card)]">
          <CardHeader>
            <CardTitle className="text-lg font-semibold flex items-center justify-between">
              Vehicle Type Analysis
              <Badge variant="outline">78.4% BEV</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={vehicleTypeData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    dataKey="value"
                    label={({ name, value, avgRange }) => `${name}: ${value}% (${avgRange}mi avg)`}
                  >
                    {vehicleTypeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value, name, props) => [
                      `${value}% (${props.payload.count.toLocaleString()})`, 
                      `${name} - Avg Range: ${props.payload.avgRange}mi`
                    ]} 
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Brand Market Share */}
        <Card className="bg-gradient-to-br from-card to-card/90 border-0 shadow-[var(--shadow-card)]">
          <CardHeader>
            <CardTitle className="text-lg font-semibold flex items-center justify-between">
              Brand Market Share
              <Badge variant="outline">Tesla leads 42.8%</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={brandMarketShareData.slice(0, 6)} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} angle={-45} textAnchor="end" height={60} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip 
                    formatter={(value, name) => {
                      if (name === 'vehicles') return [value.toLocaleString(), 'Vehicles'];
                      if (name === 'share') return [`${value}%`, 'Market Share'];
                      return [value, name];
                    }}
                    labelStyle={{ color: 'hsl(var(--foreground))' }}
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }}
                  />
                  <Bar dataKey="vehicles" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Range Distribution Analysis */}
        <Card className="bg-gradient-to-br from-card to-card/90 border-0 shadow-[var(--shadow-card)]">
          <CardHeader>
            <CardTitle className="text-lg font-semibold flex items-center justify-between">
              Range Distribution
              <Badge variant="outline">37.4% 251-350mi</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={rangeDistributionData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis dataKey="range" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip 
                    formatter={(value, name) => {
                      if (name === 'count') return [value.toLocaleString(), 'Vehicles'];
                      if (name === 'percentage') return [`${value}%`, 'Percentage'];
                      return [value, name];
                    }}
                    labelStyle={{ color: 'hsl(var(--foreground))' }}
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }}
                  />
                  <Bar dataKey="count" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Second Row - Trends and Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Yearly Adoption Trend */}
        <Card className="bg-gradient-to-br from-card to-card/90 border-0 shadow-[var(--shadow-card)]">
          <CardHeader>
            <CardTitle className="text-lg font-semibold flex items-center justify-between">
              EV Adoption Growth Trend
              <Badge variant="outline">549% growth since 2018</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={yearlyAdoptionData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis dataKey="year" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip 
                    formatter={(value, name) => {
                      const labels = {
                        total: 'Total Registrations',
                        bev: 'Battery Electric (BEV)',
                        phev: 'Plug-in Hybrid (PHEV)',
                        cafvEligible: 'CAFV Eligible'
                      };
                      return [value.toLocaleString(), labels[name] || name];
                    }}
                    labelStyle={{ color: 'hsl(var(--foreground))' }}
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="total" 
                    fill="hsl(var(--muted))" 
                    stroke="hsl(var(--muted-foreground))"
                    fillOpacity={0.2}
                  />
                  <Bar dataKey="bev" fill="hsl(var(--primary))" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="phev" fill="hsl(var(--accent))" radius={[2, 2, 0, 0]} />
                  <Line 
                    type="monotone" 
                    dataKey="cafvEligible" 
                    stroke="hsl(var(--destructive))" 
                    strokeWidth={3}
                    dot={{ r: 4 }}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Price vs Range Analysis */}
        <Card className="bg-gradient-to-br from-card to-card/90 border-0 shadow-[var(--shadow-card)]">
          <CardHeader>
            <CardTitle className="text-lg font-semibold flex items-center justify-between">
              Price Range vs CAFV Eligibility
              <Badge variant="outline">Sweet spot: $30-50k</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={priceRangeAnalysis} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis dataKey="priceRange" tick={{ fontSize: 12 }} />
                  <YAxis yAxisId="left" tick={{ fontSize: 12 }} />
                  <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 12 }} />
                  <Tooltip 
                    formatter={(value, name) => {
                      const labels = {
                        count: 'Vehicle Count',
                        avgRange: 'Average Range (mi)',
                        cafvRate: 'CAFV Eligible (%)'
                      };
                      return [
                        name === 'count' ? value.toLocaleString() : name === 'cafvRate' ? `${value}%` : `${value} mi`,
                        labels[name] || name
                      ];
                    }}
                    labelStyle={{ color: 'hsl(var(--foreground))' }}
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }}
                  />
                  <Bar yAxisId="left" dataKey="count" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} opacity={0.7} />
                  <Line yAxisId="right" type="monotone" dataKey="avgRange" stroke="hsl(var(--accent))" strokeWidth={3} />
                  <Line yAxisId="right" type="monotone" dataKey="cafvRate" stroke="hsl(var(--destructive))" strokeWidth={3} strokeDasharray="5 5" />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}