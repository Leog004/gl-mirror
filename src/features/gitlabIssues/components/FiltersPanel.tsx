import { useIssuesContext } from "../context/IssuesContext";
import { FilterSelect } from "./FilterSelect";

export function FiltersPanel() {
  const { filters, filterOptions, actions } = useIssuesContext();

  return (
    <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900">Filters</h2>
        <button
          onClick={actions.resetFilters}
          className="text-sm font-medium text-slate-600 hover:text-slate-900"
        >
          Reset
        </button>
      </div>

      <div className="grid gap-3 md:grid-cols-5">
        <FilterSelect
          label="Scope"
          value={filters.scope}
          options={filterOptions.scope}
          onChange={(value) => actions.updateFilter("scope", value)}
        />
        <FilterSelect
          label="Project"
          value={filters.project}
          options={filterOptions.project}
          onChange={(value) => actions.updateFilter("project", value)}
        />
        <FilterSelect
          label="State"
          value={filters.state}
          options={filterOptions.state}
          onChange={(value) => actions.updateFilter("state", value)}
        />
        <FilterSelect
          label="Assignee"
          value={filters.assignee}
          options={filterOptions.assignee}
          onChange={(value) => actions.updateFilter("assignee", value)}
        />
        <FilterSelect
          label="Label"
          value={filters.label}
          options={filterOptions.label}
          onChange={(value) => actions.updateFilter("label", value)}
        />
      </div>
    </div>
  );
}