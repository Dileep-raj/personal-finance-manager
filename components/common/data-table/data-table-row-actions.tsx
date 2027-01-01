"use client"

import type { Row, RowData } from "@tanstack/react-table"
import { MoreHorizontal } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuShortcut,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import type { DataTableFeatures } from "./data-table-features"

export interface DataTableRowAction<TData> {
    label: string
    onSelect: (data: TData) => void
    destructive?: boolean
    disabled?: boolean
    shortcut?: string
}

function DataTableRowActions<TData extends RowData>({
    row,
    actions,
}: {
    row: Row<DataTableFeatures, TData>
    actions: DataTableRowAction<TData>[]
}) {
    const regularActions = actions.filter((action) => !action.destructive)
    const destructiveActions = actions.filter((action) => action.destructive)

    return (
        <DropdownMenu>
            <DropdownMenuTrigger
                render={
                    <Button variant="ghost" size="icon" className="size-8">
                        <MoreHorizontal />
                        <span className="sr-only">Open row actions</span>
                    </Button>
                }
            />
            <DropdownMenuContent align="end" className="w-40">
                {regularActions.map((action) => (
                    <DropdownMenuItem
                        key={action.label}
                        disabled={action.disabled}
                        onClick={() => action.onSelect(row.original)}
                    >
                        {action.label}
                        {action.shortcut && (
                            <DropdownMenuShortcut>{action.shortcut}</DropdownMenuShortcut>
                        )}
                    </DropdownMenuItem>
                ))}
                {destructiveActions.length > 0 && (
                    <>
                        {regularActions.length > 0 && <DropdownMenuSeparator />}
                        {destructiveActions.map((action) => (
                            <DropdownMenuItem
                                key={action.label}
                                variant="destructive"
                                disabled={action.disabled}
                                onClick={() => action.onSelect(row.original)}
                            >
                                {action.label}
                                {action.shortcut && (
                                    <DropdownMenuShortcut>{action.shortcut}</DropdownMenuShortcut>
                                )}
                            </DropdownMenuItem>
                        ))}
                    </>
                )}
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

export { DataTableRowActions }