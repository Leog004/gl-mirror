import { useMemo } from "react";
import type { GitLabIssue, IssueSummary } from "../types/issue.types";

export function useIssueSummary(issues: GitLabIssue[]): IssueSummary {
  return useMemo(
    () => ({
      total: issues.length,
      open: issues.filter((issue) => issue.state === "opened").length,
      closed: issues.filter((issue) => issue.state === "closed").length,
      high: issues.filter((issue) => issue.priority === "High").length,
    }),
    [issues]
  );
}