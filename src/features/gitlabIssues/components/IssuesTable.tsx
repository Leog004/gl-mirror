import type { ReactNode } from "react";
import type { GitLabIssue } from "../types/issue.types";
import { Badge } from "./Badge";
import { LabelPill } from "./LabelPill";

type IssuesTableProps = {
  issues: GitLabIssue[];
};

export function IssuesTable({ issues }: IssuesTableProps) {
  return (
    <div className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-200">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left">
          <thead className="bg-slate-100 text-sm text-slate-600">
            <tr>
              <TableHeader>Issue</TableHeader>
              <TableHeader>Project</TableHeader>
              <TableHeader>State</TableHeader>
              <TableHeader>Priority</TableHeader>
              <TableHeader>Author</TableHeader>
              <TableHeader>Assignees</TableHeader>
              <TableHeader>Labels</TableHeader>
              <TableHeader>Created</TableHeader>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-sm text-slate-700">
            {issues.map((issue) => (
              <IssueRow key={issue.id} issue={issue} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function TableHeader({ children }: { children: ReactNode }) {
  return <th className="px-6 py-4 font-semibold">{children}</th>;
}

function IssueRow({ issue }: { issue: GitLabIssue }) {
  const assignees = issue.assignees.length > 0 ? issue.assignees.join(", ") : "Unassigned";

  return (
    <tr className="hover:bg-slate-50">
      <td className="px-6 py-5 align-top">
        <div className="space-y-1">
          <div className="font-semibold text-slate-900">#{issue.iid}</div>
          <a href={issue.webUrl} className="block max-w-md text-sm font-medium text-slate-800 hover:underline">
            {issue.title}
          </a>
          <div className="text-xs text-slate-500">Internal ID: {issue.id}</div>
        </div>
      </td>
      <td className="px-6 py-5 align-top">{issue.project}</td>
      <td className="px-6 py-5 align-top">
        <Badge tone={issue.state}>{issue.state}</Badge>
      </td>
      <td className="px-6 py-5 align-top">
        <Badge tone={issue.priority}>{issue.priority}</Badge>
      </td>
      <td className="px-6 py-5 align-top">{issue.author}</td>
      <td className="px-6 py-5 align-top">{assignees}</td>
      <td className="px-6 py-5 align-top">
        <div className="flex max-w-xs flex-wrap gap-2">
          {issue.labels.map((label) => (
            <LabelPill key={label} label={label} />
          ))}
        </div>
      </td>
      <td className="px-6 py-5 align-top">{issue.createdAt}</td>
    </tr>
  );
}