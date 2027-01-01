"use client"

import type { ReactNode } from "react"
import type { ReactTable, RowData } from "@tanstack/react-table"
import { X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

import type { DataTableFeatures } from "./data-table-features"
import {
    DataTableFacetedFilter,
    type DataTableFilterOption,
} from "./data-table-faceted-filter"
import { DataTableViewOptions } from "./data-table-view-options"

export interface DataTableFacetedFilterConfig {
    columnId: string
    title: string
    options: DataTableFilterOption[]
}

interface DataTableToolbarProps<TData extends RowData> {
    table: ReactTable<DataTableFeatures, TData>
    searchColumn?: string
    searchPlaceholder?: string
    facetedFilters?: DataTableFacetedFilterConfig[]
    actions?: ReactNode
}

function DataTableToolbar<TData extends RowData>({
    table,
    searchColumn,
    searchPlaceholder = "Search...",
    facetedFilters = [],
    actions,
}: DataTableToolbarProps<TData>) {
    const isFiltered = table.state.columnFilters.length > 0
    const search = searchColumn ? table.getColumn(searchColumn) : undefined

    return (
        <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
                {search?.getCanFilter() && (
                    <Input
                        placeholder={searchPlaceholder}
                        value={(search.getFilterValue() as string) ?? ""}
                        onChange={(event) => search.setFilterValue(event.target.value)}
                        className="h-8 w-full sm:w-[220px]"
                        aria-label={searchPlaceholder}
                    />
                )}
                {facetedFilters.map((filter) => {
                    const column = table.getColumn(filter.columnId)
                    if (!column?.getCanFilter()) return null

                    return (
                        <DataTableFacetedFilter
                            key={filter.columnId}
                            column={column}
                            title={filter.title}
                            options={filter.options}
                        />
                    )
                })}
                {isFiltered && (
                    <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 px-2 lg:px-3"
                        onClick={() => table.resetColumnFilters()}
                    >
                        Reset
                        <X />
                    </Button>
                )}
            </div>
            <div className="flex items-center gap-2">
                <DataTableViewOptions table={table} />
                {actions}
            </div>
        </div>
    )
}

export { DataTableToolbar }