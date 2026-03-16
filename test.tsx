import React, { createContext, useCallback, useContext, useMemo, useState } from "react";

export default function App() {
  return <GitLabIssuesFeature />;
}

function GitLabIssuesFeature() {
  return (
    <IssuesProvider>
      <GitLabIssuesPage />
    </IssuesProvider>
  );
}

type IssueState = "opened" | "closed";
type IssuePriority = "High" | "Medium" | "Low";
type ScopeFilter = "group" | "project";

type GitLabIssue = {
  id: number;
  iid: number;
  title: string;
  state: IssueState;
  author: string;
  assignees: string[];
  labels: string[];
  createdAt: string;
  webUrl: string;
  project: string;
  priority: IssuePriority;
  epic: string;
};

type EpicGroup = {
  epic: string;
  project: string;
  completion: number;
  totalIssues: number;
  openIssues: number;
  closedIssues: number;
  issues: GitLabIssue[];
};

type IssueFilters = {
  scope: ScopeFilter;
  project: string;
  state: IssueState | "all";
  assignee: string;
  label: string;
};

type FilterOption = {
  label: string;
  value: string;
};

type IssueSummary = {
  total: number;
  open: number;
  closed: number;
  high: number;
};

type IssuesContextValue = {
  issues: GitLabIssue[];
  filteredIssues: GitLabIssue[];
  epicGroups: EpicGroup[];
  filters: IssueFilters;
  summary: IssueSummary;
  filterOptions: Record<string, FilterOption[]>;
  expandedEpics: Record<string, boolean>;
  isLoading: boolean;
  actions: {
    fetchIssues: () => Promise<void>;
    exportIssues: () => void;
    updateFilter: (name: keyof IssueFilters, value: string) => void;
    resetFilters: () => void;
    toggleEpic: (epic: string) => void;
  };
};

const DEMO_ISSUES: GitLabIssue[] = [
  {
    id: 101,
    iid: 12,
    title: "Add export-to-Excel button for GitLab issues report",
    state: "opened",
    author: "Leo Garza",
    assignees: ["Ryan Keo"],
    labels: ["frontend", "reporting"],
    createdAt: "2026-03-01",
    webUrl: "#",
    project: "Issue Exporter",
    priority: "Medium",
    epic: "GitLab Reporting Foundation",
  },
  {
    id: 102,
    iid: 13,
    title: "Implement GitLab pagination support for pulling all issues across projects",
    state: "opened",
    author: "Sara Diaz",
    assignees: ["Leo Garza"],
    labels: ["backend", "gitlab-api"],
    createdAt: "2026-03-02",
    webUrl: "#",
    project: "Issue Exporter",
    priority: "High",
    epic: "GitLab Reporting Foundation",
  },
  {
    id: 103,
    iid: 14,
    title: "Improve table spacing and readability in issues dashboard",
    state: "closed",
    author: "Leo Garza",
    assignees: [],
    labels: ["ui", "ux"],
    createdAt: "2026-03-04",
    webUrl: "#",
    project: "Issue Exporter",
    priority: "Low",
    epic: "GitLab Reporting Foundation",
  },
  {
    id: 104,
    iid: 15,
    title: "Allow export of filtered issues only",
    state: "opened",
    author: "Amelia Chen",
    assignees: ["Leo Garza", "Ryan Keo"],
    labels: ["excel", "feature"],
    createdAt: "2026-03-06",
    webUrl: "#",
    project: "Reporting",
    priority: "High",
    epic: "Excel Export Experience",
  },
  {
    id: 105,
    iid: 16,
    title: "Add assignee and label filters to dashboard",
    state: "opened",
    author: "Noah Patel",
    assignees: ["Leo Garza"],
    labels: ["frontend", "filters"],
    createdAt: "2026-03-09",
    webUrl: "#",
    project: "Reporting",
    priority: "Medium",
    epic: "Excel Export Experience",
  },
];

const FILTER_DEFAULTS: IssueFilters = {
  scope: "group",
  project: "all",
  state: "all",
  assignee: "all",
  label: "all",
};

const BADGE_STYLES: Record<string, string> = {
  opened: "bg-emerald-100 text-emerald-700 border border-emerald-200",
  closed: "bg-slate-100 text-slate-700 border border-slate-200",
  High: "bg-red-100 text-red-700 border border-red-200",
  Medium: "bg-amber-100 text-amber-700 border border-amber-200",
  Low: "bg-sky-100 text-sky-700 border border-sky-200",
};

const IssuesContext = createContext<IssuesContextValue | null>(null);

function IssuesProvider({ children }: { children: React.ReactNode }) {
  const [issues, setIssues] = useState<GitLabIssue[]>(DEMO_ISSUES);
  const [filters, setFilters] = useState<IssueFilters>(FILTER_DEFAULTS);
  const [isLoading, setIsLoading] = useState(false);
  const [expandedEpics, setExpandedEpics] = useState<Record<string, boolean>>({});

  const filteredIssues = useFilteredIssues(issues, filters);
  const epicGroups = useEpicGroups(filteredIssues);
  const summary = useIssueSummary(filteredIssues);
  const filterOptions = useFilterOptions(issues);

  const fetchIssues = useCallback(async () => {
    setIsLoading(true);
    try {
      const nextIssues = await fetchGitLabIssues();
      setIssues(nextIssues);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const exportIssues = useCallback(() => {
    exportGitLabIssues(filteredIssues);
  }, [filteredIssues]);

  const updateFilter = useCallback((name: keyof IssueFilters, value: string) => {
    setFilters((current) => ({
      ...current,
      [name]: value,
    }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(FILTER_DEFAULTS);
  }, []);

  const toggleEpic = useCallback((epic: string) => {
    setExpandedEpics((current) => ({
      ...current,
      [epic]: !current[epic],
    }));
  }, []);

  const value = useMemo<IssuesContextValue>(
    () => ({
      issues,
      filteredIssues,
      epicGroups,
      filters,
      summary,
      filterOptions,
      expandedEpics,
      isLoading,
      actions: {
        fetchIssues,
        exportIssues,
        updateFilter,
        resetFilters,
        toggleEpic,
      },
    }),
    [issues, filteredIssues, epicGroups, filters, summary, filterOptions, expandedEpics, isLoading, fetchIssues, exportIssues, updateFilter, resetFilters, toggleEpic]
  );

  return <IssuesContext.Provider value={value}>{children}</IssuesContext.Provider>;
}

function GitLabIssuesPage() {
  const { epicGroups, expandedEpics, summary, isLoading, actions } = useIssuesContext();

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="mx-auto max-w-7xl space-y-6">
        <DashboardHeader isLoading={isLoading} onFetchIssues={actions.fetchIssues} onExportIssues={actions.exportIssues} />
        <IssueSummaryGrid summary={summary} />
        <FiltersPanel />
        <EpicsTable epicGroups={epicGroups} expandedEpics={expandedEpics} onToggleEpic={actions.toggleEpic} />
      </div>
    </div>
  );
}

function DashboardHeader({ isLoading, onFetchIssues, onExportIssues }: { isLoading: boolean; onFetchIssues: () => Promise<void>; onExportIssues: () => void; }) {
  return (
    <div className="flex flex-col gap-4 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 md:flex-row md:items-center md:justify-between">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">GitLab Epics Dashboard</h1>
        <p className="mt-2 text-sm text-slate-600">Review epics first, then expand the associated tasks when needed.</p>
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

function FiltersPanel() {
  const { filters, filterOptions, actions } = useIssuesContext();

  return (
    <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900">Filters</h2>
        <button onClick={actions.resetFilters} className="text-sm font-medium text-slate-600 hover:text-slate-900">Reset</button>
      </div>

      <div className="grid gap-3 md:grid-cols-5">
        <FilterSelect label="Scope" value={filters.scope} options={filterOptions.scope} onChange={(v) => actions.updateFilter("scope", v)} />
        <FilterSelect label="Project" value={filters.project} options={filterOptions.project} onChange={(v) => actions.updateFilter("project", v)} />
        <FilterSelect label="State" value={filters.state} options={filterOptions.state} onChange={(v) => actions.updateFilter("state", v)} />
        <FilterSelect label="Assignee" value={filters.assignee} options={filterOptions.assignee} onChange={(v) => actions.updateFilter("assignee", v)} />
        <FilterSelect label="Label" value={filters.label} options={filterOptions.label} onChange={(v) => actions.updateFilter("label", v)} />
      </div>
    </div>
  );
}

function FilterSelect({ label, value, options, onChange }: { label: string; value: string; options: FilterOption[]; onChange: (value: string) => void; }) {
  return (
    <label className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
      <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</div>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="mt-2 w-full bg-transparent text-sm font-medium text-slate-800 outline-none">
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </label>
  );
}

function EpicsTable({ epicGroups, expandedEpics, onToggleEpic }: { epicGroups: EpicGroup[]; expandedEpics: Record<string, boolean>; onToggleEpic: (epic: string) => void; }) {
  return (
    <div className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-200">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left">
          <thead className="bg-slate-100 text-sm text-slate-600">
            <tr>
              <TableHeader>Epic</TableHeader>
              <TableHeader>Project</TableHeader>
              <TableHeader>Progress</TableHeader>
              <TableHeader>Tasks</TableHeader>
              <TableHeader>Open</TableHeader>
              <TableHeader>Closed</TableHeader>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-sm text-slate-700">
            {epicGroups.map((epicGroup) => {
              const isExpanded = !!expandedEpics[epicGroup.epic];

              return (
                <React.Fragment key={epicGroup.epic}>
                  <EpicRow epicGroup={epicGroup} isExpanded={isExpanded} onToggle={() => onToggleEpic(epicGroup.epic)} />
                  {isExpanded ? epicGroup.issues.map((issue) => (
                    <TaskSubRow key={issue.id} issue={issue} />
                  )) : null}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function TableHeader({ children }: { children: React.ReactNode }) {
  return <th className="px-6 py-4 font-semibold">{children}</th>;
}

function EpicRow({ epicGroup, isExpanded, onToggle }: { epicGroup: EpicGroup; isExpanded: boolean; onToggle: () => void; }) {
  return (
    <tr className="cursor-pointer bg-slate-50/80 hover:bg-slate-100/80" onClick={onToggle}>
      <td className="px-6 py-5 align-top">
        <div className="flex items-start gap-3">
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onToggle();
            }}
            className="mt-0.5 flex h-7 w-7 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700"
            aria-label={isExpanded ? `Collapse ${epicGroup.epic}` : `Expand ${epicGroup.epic}`}
            aria-expanded={isExpanded}
          >
            <span className={`transition-transform ${isExpanded ? "rotate-90" : ""}`}>▶</span>
          </button>
          <div className="space-y-1">
            <div className="text-base font-semibold text-slate-900">{epicGroup.epic}</div>
            <div className="text-xs text-slate-500">{isExpanded ? "Tasks visible" : "Click to expand tasks"}</div>
          </div>
        </div>
      </td>
      <td className="px-6 py-5 align-top">{epicGroup.project}</td>
      <td className="px-6 py-5 align-top">
        <div className="min-w-40">
          <div className="mb-1 flex items-center justify-between text-xs text-slate-500">
            <span>{epicGroup.completion}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
            <div className="h-full rounded-full bg-slate-900" style={{ width: `${epicGroup.completion}%` }} />
          </div>
        </div>
      </td>
      <td className="px-6 py-5 align-top font-medium text-slate-900">{epicGroup.totalIssues}</td>
      <td className="px-6 py-5 align-top">{epicGroup.openIssues}</td>
      <td className="px-6 py-5 align-top">{epicGroup.closedIssues}</td>
    </tr>
  );
}

function TaskSubRow({ issue }: { issue: GitLabIssue }) {
  const assignees = issue.assignees.length ? issue.assignees.join(", ") : "Unassigned";

  return (
    <tr className="border-t border-slate-100 bg-white hover:bg-slate-50/60">
      <td colSpan={2} className="px-6 py-4 pl-12 align-top">
        <div className="space-y-1">
          <div className="text-xs font-semibold uppercase tracking-wide text-slate-400">Task</div>
          <div className="font-medium text-slate-900">#{issue.iid} {issue.title}</div>
          <div className="text-xs text-slate-500">{issue.project} • {issue.createdAt}</div>
        </div>
      </td>
      <td className="px-6 py-4 align-top"><Badge tone={issue.state}>{issue.state}</Badge></td>
      <td className="px-6 py-4 align-top"><Badge tone={issue.priority}>{issue.priority}</Badge></td>
      <td className="px-6 py-4 align-top text-slate-600">{issue.author}</td>
      <td className="px-6 py-4 align-top">
        <div className="space-y-2">
          <div className="text-sm text-slate-600">{assignees}</div>
          <div className="flex max-w-xs flex-wrap gap-2">
            {issue.labels.map((label) => (
              <LabelPill key={label} label={label} />
            ))}
          </div>
        </div>
      </td>
    </tr>
  );
}

function IssueSummaryGrid({ summary }: { summary: IssueSummary }) {
  const cards = [
    { label: "Total Issues", value: summary.total },
    { label: "Open", value: summary.open },
    { label: "Closed", value: summary.closed },
    { label: "High Priority", value: summary.high },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-4">
      {cards.map((card) => (
        <StatCard key={card.label} label={card.label} value={card.value} />
      ))}
    </div>
  );
}

function ActionButton({ className, children, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={`rounded-2xl px-5 py-3 text-sm font-semibold shadow-sm transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60 ${className ?? ""}`} {...props}>
      {children}
    </button>
  );
}

function Badge({ tone, children }: { tone: string; children: React.ReactNode }) {
  return <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${BADGE_STYLES[tone]}`}>{children}</span>;
}

function LabelPill({ label }: { label: string }) {
  return <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">{label}</span>;
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
      <div className="text-sm font-medium text-slate-500">{label}</div>
      <div className="mt-2 text-3xl font-bold text-slate-900">{value}</div>
    </div>
  );
}

function useIssuesContext() {
  const context = useContext(IssuesContext);
  if (!context) throw new Error("useIssuesContext must be used within an IssuesProvider.");
  return context;
}

function useFilteredIssues(issues: GitLabIssue[], filters: IssueFilters) {
  return useMemo(() => {
    return issues.filter((issue) => {
      const matchesProject = filters.project === "all" || issue.project === filters.project;
      const matchesState = filters.state === "all" || issue.state === filters.state;
      const matchesAssignee = filters.assignee === "all" || issue.assignees.includes(filters.assignee);
      const matchesLabel = filters.label === "all" || issue.labels.includes(filters.label);
      return matchesProject && matchesState && matchesAssignee && matchesLabel;
    });
  }, [issues, filters]);
}

function useEpicGroups(issues: GitLabIssue[]) {
  return useMemo(() => {
    const groups = new Map<string, GitLabIssue[]>();

    for (const issue of issues) {
      const current = groups.get(issue.epic) ?? [];
      current.push(issue);
      groups.set(issue.epic, current);
    }

    return Array.from(groups.entries()).map(([epic, epicIssues]) => {
      const closedIssues = epicIssues.filter((issue) => issue.state === "closed").length;
      const openIssues = epicIssues.length - closedIssues;
      const completion = epicIssues.length === 0 ? 0 : Math.round((closedIssues / epicIssues.length) * 100);

      return {
        epic,
        project: epicIssues[0]?.project ?? "",
        completion,
        totalIssues: epicIssues.length,
        openIssues,
        closedIssues,
        issues: [...epicIssues].sort((left, right) => left.iid - right.iid),
      } satisfies EpicGroup;
    }).sort((left, right) => left.epic.localeCompare(right.epic));
  }, [issues]);
}

function useIssueSummary(issues: GitLabIssue[]): IssueSummary {
  return useMemo(() => ({
    total: issues.length,
    open: issues.filter((i) => i.state === "opened").length,
    closed: issues.filter((i) => i.state === "closed").length,
    high: issues.filter((i) => i.priority === "High").length,
  }), [issues]);
}

function useFilterOptions(issues: GitLabIssue[]) {
  return useMemo(() => {
    const projects = uniqueValues(issues.map((i) => i.project));
    const assignees = uniqueValues(issues.flatMap((i) => i.assignees));
    const labels = uniqueValues(issues.flatMap((i) => i.labels));

    return {
      scope: toOptions(["group", "project"]),
      project: [{ label: "All Projects", value: "all" }, ...toOptions(projects)],
      state: [{ label: "All", value: "all" }, ...toOptions(["opened", "closed"])],
      assignee: [{ label: "Any", value: "all" }, ...toOptions(assignees)],
      label: [{ label: "Any", value: "all" }, ...toOptions(labels)],
    };
  }, [issues]);
}

async function fetchGitLabIssues(): Promise<GitLabIssue[]> {
  await wait(600);
  return DEMO_ISSUES;
}

function exportGitLabIssues(issues: GitLabIssue[]) {
  console.info("Export filtered issues", issues);
}

function uniqueValues(values: string[]) {
  return [...new Set(values)].filter(Boolean).sort((a, b) => a.localeCompare(b));
}

function toOptions(values: string[]): FilterOption[] {
  return values.map((v) => ({ label: startCase(v), value: v }));
}

function startCase(value: string) {
  return value.replaceAll("-", " ").replaceAll("_", " ").split(" ").filter(Boolean).map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join(" ");
}

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
