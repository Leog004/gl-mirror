import type { FilterOption } from "../types/issue.types";

export function uniqueValues(values: string[]) {
  return [...new Set(values)].filter(Boolean).sort((a, b) => a.localeCompare(b));
}

export function toOptions(values: string[]): FilterOption[] {
  return values.map((value) => ({
    label: startCase(value),
    value,
  }));
}

export function startCase(value: string) {
  return value
    .replaceAll("-", " ")
    .replaceAll("_", " ")
    .split(" ")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}