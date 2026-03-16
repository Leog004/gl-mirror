import { IssuesProvider, useIssuesContext } from "./context/IssuesContext";
import { DashboardHeader } from "./components/DashboardHeader";
import { IssueSummaryGrid } from "./components/IssueSummaryGrid";
import { FiltersPanel } from "./components/FiltersPanel";
import { IssuesTable } from "./components/IssuesTable";

function GitLabIssuesPage() {
  const { filteredIssues, summary, isLoading, actions } = useIssuesContext();

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="mx-auto max-w-7xl space-y-6">
        <DashboardHeader
          isLoading={isLoading}
          onFetchIssues={actions.fetchIssues}
          onExportIssues={actions.exportIssues}
        />
        <IssueSummaryGrid summary={summary} />
        <FiltersPanel />
        <IssuesTable issues={filteredIssues} />
      </div>
    </div>
  );
}

export function GitLabIssuesFeature() {
  return (
    <IssuesProvider>
      <GitLabIssuesPage />
    </IssuesProvider>
  );
}