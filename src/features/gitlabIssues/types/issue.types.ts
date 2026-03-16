export type IssueState = "opened" | "closed";
export type IssuePriority = "High" | "Medium" | "Low";
export type ScopeFilter = "group" | "project";

export type GitLabIssue = {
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
};

export type IssueFilters = {
  scope: ScopeFilter;
  project: string;
  state: IssueState | "all";
  assignee: string;
  label: string;
};

export type FilterOption = {
  label: string;
  value: string;
};

export type IssueSummary = {
  total: number;
  open: number;
  closed: number;
  high: number;
};

export type IssuesContextValue = {
  issues: GitLabIssue[];
  filteredIssues: GitLabIssue[];
  filters: IssueFilters;
  summary: IssueSummary;
  filterOptions: {
    scope: FilterOption[];
    project: FilterOption[];
    state: FilterOption[];
    assignee: FilterOption[];
    label: FilterOption[];
  };
  isLoading: boolean;
  actions: {
    fetchIssues: () => Promise<void>;
    exportIssues: () => void;
    updateFilter: (name: keyof IssueFilters, value: string) => void;
    resetFilters: () => void;
  };
};