'use client'

import { useEffect, useState } from 'react'
import { createColumnHelper } from '@tanstack/react-table'

import {
    DataTable,
    DataTableColumnHeader,
    DataTableRowActions,
    type DataTableFeatures,
    type DataTableRowAction
} from '@/components/common/data-table'
import { getAllUserTransactions } from '@/lib/actions/transaction'
import { TransactionTypeEnum } from '@/lib/types'

type TransactionResult = Awaited<ReturnType<typeof getAllUserTransactions>>
type TransactionTableRow = Extract<TransactionResult, { success: true }>['data'][number]

const columnHelper = createColumnHelper<DataTableFeatures, TransactionTableRow>()
const amountFormatter = new Intl.NumberFormat(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
})
const dateTimeFormatter = new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short'
})

const rowActions: DataTableRowAction<TransactionTableRow>[] = [
    { label: 'Edit', onSelect: () => { }, disabled: true },
    { label: 'Delete', onSelect: () => { }, destructive: true, disabled: true }
]

const columns = columnHelper.columns([
    columnHelper.accessor('amount', {
        header: ({ column }) => <DataTableColumnHeader column={column} title='Amount' />,
        cell: ({ getValue }) => amountFormatter.format(getValue())
    }),
    columnHelper.accessor('counterparty', {
        header: ({ column }) => <DataTableColumnHeader column={column} title='Counter party' />,
        cell: ({ getValue }) => getValue() || 'Not provided',
        filterFn: 'includesString'
    }),
    columnHelper.accessor('transactionType', {
        header: ({ column }) => <DataTableColumnHeader column={column} title='Type' />,
        cell: ({ getValue }) => TransactionTypeEnum[getValue()]
    }),
    columnHelper.accessor('transactionDate', {
        header: ({ column }) => <DataTableColumnHeader column={column} title='Date & Time' />,
        cell: ({ getValue }) => dateTimeFormatter.format(new Date(getValue()))
    }),
    columnHelper.display({
        id: 'actions',
        header: () => <span className='sr-only'>Actions</span>,
        cell: ({ row }) => <DataTableRowActions row={row} actions={rowActions} />
    })
])

const TransactionsTable = () => {
    const [transactions, setTransactions] = useState<TransactionTableRow[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        let cancelled = false

        void getAllUserTransactions()
            .then(result => {
                if (cancelled) return
                if (!result.success) {
                    setError(result.error)
                    return
                }
                setTransactions(result.data)
            })
            .catch(() => {
                if (!cancelled) setError('Unable to load transactions.')
            })
            .finally(() => {
                if (!cancelled) setIsLoading(false)
            })

        return () => {
            cancelled = true
        }
    }, [])

    return (
        <div className='container mx-auto py-10'>
            {isLoading ? (
                <p role='status' className='py-10 text-center text-muted-foreground'>
                    Loading transactions...
                </p>
            ) : error ? (
                <p role='alert' className='py-10 text-center text-destructive'>
                    {error}
                </p>
            ) : (
                <DataTable
                    columns={columns}
                    data={transactions}
                    searchColumn='counterparty'
                    searchPlaceholder='Search counter party...'
                    emptyMessage='No transactions found.'
                />
            )}
        </div>
    )
}

export default TransactionsTable
