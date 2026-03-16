import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { FILTER_DEFAULTS, DEMO_ISSUES } from "../constants/issues.constants";
import { useFilteredIssues } from "../hooks/useFilteredIssues";
import { useIssueSummary } from "../hooks/useIssueSummary";
import { useFilterOptions } from "../hooks/useFilterOptions";
import { exportGitLabIssues, fetchGitLabIssues } from "../services/issues.service";
import type { GitLabIssue, IssueFilters, IssuesContextValue } from "../types/issue.types";

const IssuesContext = createContext<IssuesContextValue | null>(null);

export function IssuesProvider({ children }: { children: React.ReactNode }) {
  const [issues, setIssues] = useState<GitLabIssue[]>(DEMO_ISSUES);
  const [filters, setFilters] = useState<IssueFilters>(FILTER_DEFAULTS);
  const [isLoading, setIsLoading] = useState(false);

  const filteredIssues = useFilteredIssues(issues, filters);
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

  const value = useMemo<IssuesContextValue>(
    () => ({
      issues,
      filteredIssues,
      filters,
      summary,
      filterOptions,
      isLoading,
      actions: {
        fetchIssues,
        exportIssues,
        updateFilter,
        resetFilters,
      },
    }),
    [issues, filteredIssues, filters, summary, filterOptions, isLoading, fetchIssues, exportIssues, updateFilter, resetFilters]
  );

  return <IssuesContext.Provider value={value}>{children}</IssuesContext.Provider>;
}

export function useIssuesContext() {
  const context = useContext(IssuesContext);

  if (!context) {
    throw new Error("useIssuesContext must be used within an IssuesProvider.");
  }

  return context;
}