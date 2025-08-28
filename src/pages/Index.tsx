import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { KPICards } from "@/components/dashboard/KPICards";
import { ChartsSection } from "@/components/dashboard/ChartsSection";
import { WashingtonMap } from "@/components/dashboard/WashingtonMap";
import { DataTable } from "@/components/dashboard/DataTable";
import { AnalyticsInsights } from "@/components/dashboard/AnalyticsInsights";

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
            <h2 className="text-2xl font-bold text-foreground mb-2">Market Analysis & Trends</h2>
            <p className="text-muted-foreground">Comprehensive visual analysis of EV adoption patterns, market share, and growth trends</p>
          </div>
          <ChartsSection />
        </section>

        {/* Analytics Insights Section */}
        <section>
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-foreground mb-2">Strategic Insights & Recommendations</h2>
            <p className="text-muted-foreground">Data-driven insights and strategic recommendations for EV policy and market development</p>
          </div>
          <AnalyticsInsights />
        </section>

        {/* Map Section */}
        <section>
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-foreground mb-2">Geographic Distribution Analysis</h2>
            <p className="text-muted-foreground">Regional EV adoption patterns and county-level market penetration across Washington State</p>
          </div>
          <WashingtonMap />
        </section>

        {/* Data Table Section */}
        <section>
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-foreground mb-2">Vehicle Registry Explorer</h2>
            <p className="text-muted-foreground">Interactive data exploration with advanced search, filtering, and detailed vehicle specifications</p>
          </div>
          <DataTable />
        </section>
      </div>
    </DashboardLayout>
  );
};

export default Index;
