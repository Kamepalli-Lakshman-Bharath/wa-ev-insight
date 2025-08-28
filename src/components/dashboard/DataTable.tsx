import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Filter } from "lucide-react";

const mockVehicleData = [
  { 
    id: 1, 
    make: 'Tesla', 
    model: 'Model Y', 
    year: 2023, 
    type: 'BEV', 
    range: 330, 
    city: 'Seattle', 
    county: 'King', 
    cafv: 'Eligible',
    msrp: 54190
  },
  { 
    id: 2, 
    make: 'Tesla', 
    model: 'Model 3', 
    year: 2022, 
    type: 'BEV', 
    range: 358, 
    city: 'Bellevue', 
    county: 'King', 
    cafv: 'Eligible',
    msrp: 46990
  },
  { 
    id: 3, 
    make: 'BMW', 
    model: 'i4', 
    year: 2023, 
    type: 'BEV', 
    range: 270, 
    city: 'Redmond', 
    county: 'King', 
    cafv: 'Eligible',
    msrp: 56395
  },
  { 
    id: 4, 
    make: 'Toyota', 
    model: 'Prius Prime', 
    year: 2022, 
    type: 'PHEV', 
    range: 44, 
    city: 'Tacoma', 
    county: 'Pierce', 
    cafv: 'Eligible',
    msrp: 33460
  },
  { 
    id: 5, 
    make: 'Ford', 
    model: 'Mustang Mach-E', 
    year: 2023, 
    type: 'BEV', 
    range: 312, 
    city: 'Spokane', 
    county: 'Spokane', 
    cafv: 'Eligible',
    msrp: 48100
  },
  { 
    id: 6, 
    make: 'Chevrolet', 
    model: 'Bolt EV', 
    year: 2022, 
    type: 'BEV', 
    range: 259, 
    city: 'Vancouver', 
    county: 'Clark', 
    cafv: 'Eligible',
    msrp: 31995
  },
  { 
    id: 7, 
    make: 'Hyundai', 
    model: 'Ioniq 5', 
    year: 2023, 
    type: 'BEV', 
    range: 303, 
    city: 'Everett', 
    county: 'Snohomish', 
    cafv: 'Eligible',
    msrp: 41245
  },
  { 
    id: 8, 
    make: 'Volvo', 
    model: 'XC90 Recharge', 
    year: 2022, 
    type: 'PHEV', 
    range: 35, 
    city: 'Kirkland', 
    county: 'King', 
    cafv: 'Not Eligible',
    msrp: 63200
  },
];

export function DataTable() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredData, setFilteredData] = useState(mockVehicleData);

  const handleSearch = (value: string) => {
    setSearchTerm(value);
    const filtered = mockVehicleData.filter(vehicle =>
      vehicle.make.toLowerCase().includes(value.toLowerCase()) ||
      vehicle.model.toLowerCase().includes(value.toLowerCase()) ||
      vehicle.city.toLowerCase().includes(value.toLowerCase()) ||
      vehicle.county.toLowerCase().includes(value.toLowerCase())
    );
    setFilteredData(filtered);
  };

  return (
    <Card className="bg-gradient-to-br from-card to-card/90 border-0 shadow-[var(--shadow-card)]">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold">Vehicle Registry Data</CardTitle>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search vehicles..."
                value={searchTerm}
                onChange={(e) => handleSearch(e.target.value)}
                className="pl-9 w-64"
              />
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-lg border overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="font-semibold">Make & Model</TableHead>
                <TableHead className="font-semibold">Year</TableHead>
                <TableHead className="font-semibold">Type</TableHead>
                <TableHead className="font-semibold">Range (mi)</TableHead>
                <TableHead className="font-semibold">Location</TableHead>
                <TableHead className="font-semibold">CAFV Status</TableHead>
                <TableHead className="font-semibold text-right">MSRP</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredData.map((vehicle) => (
                <TableRow key={vehicle.id} className="hover:bg-muted/30 transition-colors">
                  <TableCell>
                    <div>
                      <p className="font-medium">{vehicle.make} {vehicle.model}</p>
                    </div>
                  </TableCell>
                  <TableCell>{vehicle.year}</TableCell>
                  <TableCell>
                    <Badge 
                      variant={vehicle.type === 'BEV' ? 'default' : 'secondary'}
                      className={vehicle.type === 'BEV' ? 'bg-primary/10 text-primary border-primary/20' : 'bg-accent/10 text-accent border-accent/20'}
                    >
                      {vehicle.type}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <span className="font-medium">{vehicle.range}</span>
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium text-sm">{vehicle.city}</p>
                      <p className="text-xs text-muted-foreground">{vehicle.county} County</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge 
                      variant={vehicle.cafv === 'Eligible' ? 'default' : 'destructive'}
                      className={vehicle.cafv === 'Eligible' 
                        ? 'bg-accent/10 text-accent border-accent/20' 
                        : 'bg-destructive/10 text-destructive border-destructive/20'
                      }
                    >
                      {vehicle.cafv}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right font-medium">
                    ${vehicle.msrp.toLocaleString()}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        
        <div className="flex items-center justify-between mt-4 text-sm text-muted-foreground">
          <p>Showing {filteredData.length} of {mockVehicleData.length} vehicles</p>
          <p>Data updated: {new Date().toLocaleDateString()}</p>
        </div>
      </CardContent>
    </Card>
  );
}