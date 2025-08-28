import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { KPICards } from "@/components/dashboard/KPICards";
import { ChartsSection } from "@/components/dashboard/ChartsSection";
import { WashingtonMap } from "@/components/dashboard/WashingtonMap";
import { DataTable } from "@/components/dashboard/DataTable";

const Index = () => {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* KPI Cards Section */}
        <section>
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-foreground mb-2">Key Performance Indicators</h2>
            <p className="text-muted-foreground">Overview of Washington State's electric vehicle landscape</p>
          </div>
          <KPICards />
        </section>

        {/* Charts Section */}
        <section>
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-foreground mb-2">Analytics & Insights</h2>
            <p className="text-muted-foreground">Visual representation of EV adoption trends and distribution</p>
          </div>
          <ChartsSection />
        </section>

        {/* Map Section */}
        <section>
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-foreground mb-2">Geographic Distribution</h2>
            <p className="text-muted-foreground">EV adoption patterns across Washington State counties</p>
          </div>
          <WashingtonMap />
        </section>

        {/* Data Table Section */}
        <section>
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-foreground mb-2">Vehicle Registry</h2>
            <p className="text-muted-foreground">Detailed vehicle data with search and filtering capabilities</p>
          </div>
          <DataTable />
        </section>
      </div>
    </DashboardLayout>
  );
};

export default Index;
