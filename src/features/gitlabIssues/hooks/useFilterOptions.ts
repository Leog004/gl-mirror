import { useMemo } from "react";
import { toOptions, uniqueValues } from "../utils/issues.utils";
import type { GitLabIssue } from "../types/issue.types";

export function useFilterOptions(issues: GitLabIssue[]) {
  return useMemo(() => {
    const projects = uniqueValues(issues.map((issue) => issue.project));
    const assignees = uniqueValues(issues.flatMap((issue) => issue.assignees));
    const labels = uniqueValues(issues.flatMap((issue) => issue.labels));

    return {
      scope: toOptions(["group", "project"]),
      project: [{ label: "All Projects", value: "all" }, ...toOptions(projects)],
      state: [{ label: "All", value: "all" }, ...toOptions(["opened", "closed"])],
      assignee: [{ label: "Any", value: "all" }, ...toOptions(assignees)],
      label: [{ label: "Any", value: "all" }, ...toOptions(labels)],
    };
  }, [issues]);
}