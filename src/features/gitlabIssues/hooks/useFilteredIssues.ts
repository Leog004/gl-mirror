import { useMemo } from "react";
import type { GitLabIssue, IssueFilters } from "../types/issue.types";

export function useFilteredIssues(issues: GitLabIssue[], filters: IssueFilters) {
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