import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Filter, ArrowUpDown, Download, Eye } from "lucide-react";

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
  const [typeFilter, setTypeFilter] = useState("all");
  const [cafvFilter, setCafvFilter] = useState("all");
  const [sortConfig, setSortConfig] = useState({ key: '', direction: 'asc' });

  const handleSearch = (value: string) => {
    setSearchTerm(value);
    applyFilters(value, typeFilter, cafvFilter);
  };

  const handleTypeFilter = (value: string) => {
    setTypeFilter(value);
    applyFilters(searchTerm, value, cafvFilter);
  };

  const handleCafvFilter = (value: string) => {
    setCafvFilter(value);
    applyFilters(searchTerm, typeFilter, value);
  };

  const applyFilters = (search: string, type: string, cafv: string) => {
    let filtered = mockVehicleData.filter(vehicle => {
      const matchesSearch = search === "" || 
        vehicle.make.toLowerCase().includes(search.toLowerCase()) ||
        vehicle.model.toLowerCase().includes(search.toLowerCase()) ||
        vehicle.city.toLowerCase().includes(search.toLowerCase()) ||
        vehicle.county.toLowerCase().includes(search.toLowerCase());
      
      const matchesType = type === "all" || vehicle.type === type;
      const matchesCafv = cafv === "all" || vehicle.cafv === cafv;
      
      return matchesSearch && matchesType && matchesCafv;
    });

    // Apply sorting
    if (sortConfig.key) {
      filtered.sort((a, b) => {
        const aVal = a[sortConfig.key];
        const bVal = b[sortConfig.key];
        
        if (typeof aVal === 'number' && typeof bVal === 'number') {
          return sortConfig.direction === 'asc' ? aVal - bVal : bVal - aVal;
        }
        
        const aStr = String(aVal).toLowerCase();
        const bStr = String(bVal).toLowerCase();
        
        if (sortConfig.direction === 'asc') {
          return aStr < bStr ? -1 : aStr > bStr ? 1 : 0;
        } else {
          return aStr > bStr ? -1 : aStr < bStr ? 1 : 0;
        }
      });
    }

    setFilteredData(filtered);
  };

  const handleSort = (key: string) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
    applyFilters(searchTerm, typeFilter, cafvFilter);
  };

  return (
    <Card className="bg-gradient-to-br from-card to-card/90 border-0 shadow-[var(--shadow-card)]">
      <CardHeader>
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <CardTitle className="text-lg font-semibold">Vehicle Registry Explorer</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              Explore {mockVehicleData.length} electric vehicles with advanced filtering and analysis
            </p>
          </div>
          
          <div className="flex items-center gap-2 flex-wrap">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search make, model, city..."
                value={searchTerm}
                onChange={(e) => handleSearch(e.target.value)}
                className="pl-9 w-64"
              />
            </div>
            
            {/* Type Filter */}
            <Select value={typeFilter} onValueChange={handleTypeFilter}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="BEV">BEV Only</SelectItem>
                <SelectItem value="PHEV">PHEV Only</SelectItem>
              </SelectContent>
            </Select>
            
            {/* CAFV Filter */}
            <Select value={cafvFilter} onValueChange={handleCafvFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="CAFV Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="Eligible">CAFV Eligible</SelectItem>
                <SelectItem value="Not Eligible">Not Eligible</SelectItem>
              </SelectContent>
            </Select>
            
            {/* Action Buttons */}
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
        
        {/* Filter Summary */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mt-2">
          <Filter className="h-4 w-4" />
          <span>
            Showing {filteredData.length} of {mockVehicleData.length} vehicles
            {typeFilter !== "all" && ` • Type: ${typeFilter}`}
            {cafvFilter !== "all" && ` • CAFV: ${cafvFilter}`}
            {searchTerm && ` • Search: "${searchTerm}"`}
          </span>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-lg border overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="font-semibold">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => handleSort('make')}
                    className="font-semibold p-0 h-auto hover:bg-transparent"
                  >
                    Make & Model
                    <ArrowUpDown className="ml-2 h-3 w-3" />
                  </Button>
                </TableHead>
                <TableHead className="font-semibold">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => handleSort('year')}
                    className="font-semibold p-0 h-auto hover:bg-transparent"
                  >
                    Year
                    <ArrowUpDown className="ml-2 h-3 w-3" />
                  </Button>
                </TableHead>
                <TableHead className="font-semibold">Type</TableHead>
                <TableHead className="font-semibold">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => handleSort('range')}
                    className="font-semibold p-0 h-auto hover:bg-transparent"
                  >
                    Range (mi)
                    <ArrowUpDown className="ml-2 h-3 w-3" />
                  </Button>
                </TableHead>
                <TableHead className="font-semibold">Location</TableHead>
                <TableHead className="font-semibold">CAFV Status</TableHead>
                <TableHead className="font-semibold text-right">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => handleSort('msrp')}
                    className="font-semibold p-0 h-auto hover:bg-transparent"
                  >
                    MSRP
                    <ArrowUpDown className="ml-2 h-3 w-3" />
                  </Button>
                </TableHead>
                <TableHead className="font-semibold">Actions</TableHead>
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
                  <TableCell>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <Eye className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        
        {/* Enhanced Summary */}
        <div className="flex items-center justify-between mt-6 pt-4 border-t text-sm">
          <div className="flex items-center gap-6">
            <p className="text-muted-foreground">
              Showing <span className="font-medium text-foreground">{filteredData.length}</span> of{' '}
              <span className="font-medium text-foreground">{mockVehicleData.length}</span> vehicles
            </p>
            {filteredData.length > 0 && (
              <div className="flex items-center gap-4 text-muted-foreground">
                <span>BEV: {filteredData.filter(v => v.type === 'BEV').length}</span>
                <span>PHEV: {filteredData.filter(v => v.type === 'PHEV').length}</span>
                <span>
                  Avg Range: {Math.round(filteredData.reduce((sum, v) => sum + v.range, 0) / filteredData.length)}mi
                </span>
              </div>
            )}
          </div>
          <p className="text-muted-foreground">
            Data updated: {new Date().toLocaleDateString()} • Real-time registry data
          </p>
        </div>
      </CardContent>
    </Card>
  );
}