import { ActionButton } from "./ActionButton";

type DashboardHeaderProps = {
  isLoading: boolean;
  onFetchIssues: () => Promise<void>;
  onExportIssues: () => void;
};

export function DashboardHeader({
  isLoading,
  onFetchIssues,
  onExportIssues,
}: DashboardHeaderProps) {
  return (
    <div className="flex flex-col gap-4 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 md:flex-row md:items-center md:justify-between">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          GitLab Issues Export Dashboard
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Pull issues from GitLab and export filtered results to Excel.
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <ActionButton className="bg-slate-900 text-white" onClick={onFetchIssues} disabled={isLoading}>
          {isLoading ? "Fetching..." : "Fetch Issues"}
        </ActionButton>
        <ActionButton className="bg-emerald-600 text-white" onClick={onExportIssues}>
          Export to Excel
        </ActionButton>
      </div>
    </div>
  );
}