import { DEMO_ISSUES } from "../constants/issues.constants";
import { wait } from "../utils/issues.utils";
import type { GitLabIssue } from "../types/issue.types";

export async function fetchGitLabIssues(): Promise<GitLabIssue[]> {
  await wait(600);
  return DEMO_ISSUES;
}

export function exportGitLabIssues(issues: GitLabIssue[]) {
  console.info("Export filtered issues", issues);
}