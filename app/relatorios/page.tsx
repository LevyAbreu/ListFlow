import ReportsHeader from "@/src/components/reports/ReportsHeader";
import SummaryGrid from "@/src/components/reports/SummaryGrid";
import MainCharts from "@/src/components/reports/MainCharts";
import RankingsTable from "@/src/components/reports/RankingsTable";

export default function RelatoriosPage() {
  return (
    <div className="p-8 max-w-7xl mx-auto bg-primary min-h-screen">
      <ReportsHeader />
      <SummaryGrid />
      <MainCharts />
      
      {/* Rankings ocupando a largura total ou dividindo com outro componente futuramente */}
      <div className="w-full">
         <RankingsTable />
      </div>
    </div>
  );
}