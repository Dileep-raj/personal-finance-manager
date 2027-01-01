"use client"

import type { ReactTable, RowData } from "@tanstack/react-table"
import {
    ChevronLeft,
    ChevronRight,
    ChevronsLeft,
    ChevronsRight,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import type { DataTableFeatures } from "./data-table-features"

function DataTablePagination<TData extends RowData>({
    table,
}: {
    table: ReactTable<DataTableFeatures, TData>
}) {
    const pageCount = Math.max(table.getPageCount(), 1)

    return (
        <div className="flex flex-wrap items-center justify-between gap-3 px-2">
            <div className="flex-1 text-sm text-muted-foreground">
                {table.getFilteredSelectedRowModel().rows.length} of{" "}
                {table.getFilteredRowModel().rows.length} row(s) selected.
            </div>
            <div className="flex flex-wrap items-center justify-end gap-3 sm:gap-6">
                <label className="flex items-center gap-2 text-sm font-medium">
                    Rows per page
                    <select
                        aria-label="Rows per page"
                        className="h-8 rounded-md border border-input bg-background px-2 text-sm"
                        value={table.state.pagination.pageSize}
                        onChange={(event) => table.setPageSize(Number(event.target.value))}
                    >
                        {[10, 20, 25, 30, 40, 50].map((pageSize) => (
                            <option key={pageSize} value={pageSize}>
                                {pageSize}
                            </option>
                        ))}
                    </select>
                </label>
                <span className="text-sm font-medium">
                    Page {table.state.pagination.pageIndex + 1} of {pageCount}
                </span>
                <div className="flex items-center gap-2">
                    <Button
                        variant="outline"
                        size="icon"
                        className="hidden size-8 lg:flex"
                        onClick={() => table.setPageIndex(0)}
                        disabled={!table.getCanPreviousPage()}
                        aria-label="Go to first page"
                        title="Go to first page"
                    >
                        <ChevronsLeft />
                    </Button>
                    <Button
                        variant="outline"
                        size="icon"
                        className="size-8"
                        onClick={() => table.previousPage()}
                        disabled={!table.getCanPreviousPage()}
                        aria-label="Go to previous page"
                        title="Go to previous page"
                    >
                        <ChevronLeft />
                    </Button>
                    <Button
                        variant="outline"
                        size="icon"
                        className="size-8"
                        onClick={() => table.nextPage()}
                        disabled={!table.getCanNextPage()}
                        aria-label="Go to next page"
                        title="Go to next page"
                    >
                        <ChevronRight />
                    </Button>
                    <Button
                        variant="outline"
                        size="icon"
                        className="hidden size-8 lg:flex"
                        onClick={() => table.setPageIndex(pageCount - 1)}
                        disabled={!table.getCanNextPage()}
                        aria-label="Go to last page"
                        title="Go to last page"
                    >
                        <ChevronsRight />
                    </Button>
                </div>
            </div>
        </div>
    )
}

export { DataTablePagination }