import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Area, AreaChart } from "recharts";

const vehicleTypeData = [
  { name: 'BEV', value: 78, count: 143935 },
  { name: 'PHEV', value: 22, count: 40597 }
];

const cityDistributionData = [
  { name: 'Seattle', vehicles: 24580 },
  { name: 'Bellevue', vehicles: 12450 },
  { name: 'Redmond', vehicles: 8920 },
  { name: 'Tacoma', vehicles: 7650 },
  { name: 'Spokane', vehicles: 6180 },
  { name: 'Vancouver', vehicles: 5840 },
];

const monthlyTrendData = [
  { month: 'Jan', registrations: 8450, cafv: 7210 },
  { month: 'Feb', registrations: 9200, cafv: 8100 },
  { month: 'Mar', registrations: 10800, cafv: 9450 },
  { month: 'Apr', registrations: 12100, cafv: 10890 },
  { month: 'May', registrations: 13400, cafv: 12100 },
  { month: 'Jun', registrations: 14200, cafv: 12850 },
];

const COLORS = ['hsl(var(--primary))', 'hsl(var(--accent))'];

export function ChartsSection() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Vehicle Type Distribution */}
      <Card className="bg-gradient-to-br from-card to-card/90 border-0 shadow-[var(--shadow-card)]">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Vehicle Type Distribution</CardTitle>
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
                  label={({ name, value }) => `${name}: ${value}%`}
                >
                  {vehicleTypeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value}%`, 'Percentage']} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* City Distribution */}
      <Card className="bg-gradient-to-br from-card to-card/90 border-0 shadow-[var(--shadow-card)]">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Top Cities by EV Count</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={cityDistributionData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip 
                  formatter={(value) => [value.toLocaleString(), 'Vehicles']}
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

      {/* Monthly Trend */}
      <Card className="bg-gradient-to-br from-card to-card/90 border-0 shadow-[var(--shadow-card)]">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Monthly Registrations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyTrendData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <defs>
                  <linearGradient id="colorRegistrations" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorCafv" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--accent))" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(var(--accent))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip 
                  formatter={(value, name) => [value.toLocaleString(), name === 'registrations' ? 'Total Registrations' : 'CAFV Eligble']}
                  labelStyle={{ color: 'hsl(var(--foreground))' }}
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="registrations" 
                  stroke="hsl(var(--primary))" 
                  fillOpacity={1} 
                  fill="url(#colorRegistrations)"
                  strokeWidth={2}
                />
                <Area 
                  type="monotone" 
                  dataKey="cafv" 
                  stroke="hsl(var(--accent))" 
                  fillOpacity={1} 
                  fill="url(#colorCafv)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}