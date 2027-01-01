"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { PlusIcon } from "lucide-react"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { TransactionTypeEnum } from "@/lib/types"
import { Field, FieldContent, FieldLabel, FieldTitle } from "@/components/ui/field"
import { Separator } from "@/components/ui/separator"
import AddCreditForm from "@/components/forms/transactions/AddCreditForm"
import AddExpenseForm from "@/components/forms/transactions/AddExpenseForm"
import TransactionsTable from "@/components/transactions/TransactionsTable"

const ExpensePage = () => {
    const [transactionType, setTransactionType] = useState<keyof typeof TransactionTypeEnum>("debit")

    const handleTransactionTypeChange = (type: keyof typeof TransactionTypeEnum) => {
        setTransactionType(type)
    }

    return (
        <div className="container mx-auto">
            <Dialog>
                <DialogTrigger render={
                    <Button variant="default" className="mb-4">
                        <PlusIcon className="h-5 w-5 mr-2" />
                        Add New Transaction
                    </Button>
                } />
                <DialogContent className="sm:max-w-lg sm:p-5">
                    <DialogHeader>
                        <DialogTitle>Add New Transaction</DialogTitle>
                        <DialogDescription>
                            Select the type of transaction you want to add below
                        </DialogDescription>
                    </DialogHeader>
                    <RadioGroup className="flex flex-row gap-4" defaultValue="debit" onValueChange={handleTransactionTypeChange}>
                        <FieldLabel htmlFor="debit">
                            <Field orientation="horizontal">
                                <RadioGroupItem value="debit" id="debit" />
                                <FieldContent>
                                    <FieldTitle>Debit</FieldTitle>
                                </FieldContent>
                            </Field>
                        </FieldLabel>
                        <FieldLabel htmlFor="credit">
                            <Field orientation="horizontal">
                                <RadioGroupItem value="credit" id="credit" />
                                <FieldContent>
                                    <FieldTitle>Credit</FieldTitle>
                                </FieldContent>
                            </Field>
                        </FieldLabel>
                    </RadioGroup>
                    <Separator />
                    <div className="w-full no-scrollbar overflow-y-auto max-h-[50vh]">
                        {transactionType === "debit" && <AddExpenseForm />}
                        {transactionType === "credit" && <AddCreditForm />}
                    </div>
                </DialogContent>
            </Dialog>

            <TransactionsTable />
        </div>
    )
}

export default ExpensePage
