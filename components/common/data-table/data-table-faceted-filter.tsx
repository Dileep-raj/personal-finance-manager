"use client"

import type { Column, RowData } from "@tanstack/react-table"
import { Check, PlusCircle } from "lucide-react"
import { cn } from "cn"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
    CommandSeparator,
} from "@/components/ui/command"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import { Separator } from "@/components/ui/separator"

import type { DataTableFeatures } from "./data-table-features"

export interface DataTableFilterOption {
    label: string
    value: string
    icon?: React.ComponentType<{ className?: string }>
}

interface DataTableFacetedFilterProps<TData extends RowData, TValue> {
    column?: Column<DataTableFeatures, TData, TValue>
    title: string
    options: DataTableFilterOption[]
}

function DataTableFacetedFilter<TData extends RowData, TValue>({
    column,
    title,
    options,
}: DataTableFacetedFilterProps<TData, TValue>) {
    const facets = column?.getFacetedUniqueValues()
    const filterValue = column?.getFilterValue()
    const selectedValues = new Set(
        Array.isArray(filterValue) ? (filterValue as string[]) : []
    )

    return (
        <Popover>
            <PopoverTrigger
                render={
                    <Button variant="outline" size="sm" className="h-8 border-dashed" />
                }
            >
                <PlusCircle />
                {title}
                {selectedValues.size > 0 && (
                    <>
                        <Separator orientation="vertical" className="mx-2 h-4" />
                        <Badge
                            variant="secondary"
                            className="rounded-sm px-1 font-normal lg:hidden"
                        >
                            {selectedValues.size}
                        </Badge>
                        <div className="hidden gap-1 lg:flex">
                            {selectedValues.size > 2 ? (
                                <Badge variant="secondary" className="rounded-sm px-1 font-normal">
                                    {selectedValues.size} selected
                                </Badge>
                            ) : (
                                options
                                    .filter((option) => selectedValues.has(option.value))
                                    .map((option) => (
                                        <Badge
                                            variant="secondary"
                                            key={option.value}
                                            className="rounded-sm px-1 font-normal"
                                        >
                                            {option.label}
                                        </Badge>
                                    ))
                            )}
                        </div>
                    </>
                )}
            </PopoverTrigger>
            <PopoverContent className="w-50 p-0" align="start">
                <Command>
                    <CommandInput placeholder={title} />
                    <CommandList>
                        <CommandEmpty>No results found.</CommandEmpty>
                        <CommandGroup>
                            {options.map((option) => {
                                const isSelected = selectedValues.has(option.value)
                                const Icon = option.icon
                                const count = facets?.get(option.value)

                                return (
                                    <CommandItem
                                        key={option.value}
                                        value={option.label}
                                        onSelect={() => {
                                            if (isSelected) {
                                                selectedValues.delete(option.value)
                                            } else {
                                                selectedValues.add(option.value)
                                            }

                                            const values = Array.from(selectedValues)
                                            column?.setFilterValue(values.length ? values : undefined)
                                        }}
                                    >
                                        <span
                                            className={cn(
                                                "flex size-4 items-center justify-center rounded-lg border",
                                                isSelected
                                                    ? "border-primary bg-primary text-primary-foreground"
                                                    : "border-input [&_svg]:invisible"
                                            )}
                                        >
                                            <Check className="size-3.5" />
                                        </span>
                                        {Icon && <Icon className="size-4 text-muted-foreground" />}
                                        <span>{option.label}</span>
                                        {count !== undefined && (
                                            <span className="ml-auto flex size-4 items-center justify-center font-mono text-xs text-muted-foreground">
                                                {count}
                                            </span>
                                        )}
                                    </CommandItem>
                                )
                            })}
                        </CommandGroup>
                        {selectedValues.size > 0 && (
                            <>
                                <CommandSeparator />
                                <CommandGroup>
                                    <CommandItem
                                        onSelect={() => column?.setFilterValue(undefined)}
                                        className="justify-center text-center"
                                    >
                                        Clear filters
                                    </CommandItem>
                                </CommandGroup>
                            </>
                        )}
                    </CommandList>
                </Command>
            </PopoverContent>
        </Popover>
    )
}

export { DataTableFacetedFilter }