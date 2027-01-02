'use server'

import { z } from 'zod'
import type { CommonResponse } from '@/lib/types'
import { PaymentMethodEnum } from '@/lib/types'
import Loan, {
  LoanDirectionEnum,
  LoanStatusEnum
} from '@/lib/mongodb/models/loan.model'
import Transaction, {
  ITransaction
} from '@/lib/mongodb/models/transaction.model'
import { validateUserSession } from '@/lib/actions/auth'

const loanPayloadSchema = z.object({
  amount: z.coerce
    .number({ error: 'Amount must be a number' })
    .gt(0, { error: 'Amount must be greater than 0' })
    .lt(1000000000, { error: 'Maximum amount is 1000000000' }),
  transactionTitle: z.string().trim().nonempty({ error: 'Invalid title' }),
  transactionMode: z.enum(Object.keys(PaymentMethodEnum), {
    error: 'Invalid payment method'
  }),
  transactionDate: z.coerce.date({ error: 'Invalid date' }),
  tags: z
    .string({ error: 'Invalid tags' })
    .toLowerCase()
    .trim()
    .max(20, { error: 'Tag must be 20 characters or less' })
    .array()
    .max(10, { error: 'Maximum 10 tags allowed' })
    .transform(tags => [...new Set(tags.filter(Boolean))])
    .default([]),
  counterparty: z.string().trim().optional(),
  loanDirection: z.enum(LoanDirectionEnum, { error: 'Invalid loan direction' })
})

type LoanPayload = z.infer<typeof loanPayloadSchema>

interface CreatedLoanData {
  loanDirection: LoanPayload['loanDirection']
  loanStatus: keyof typeof LoanStatusEnum
  loanPayments: ITransaction[]
  loanTransaction: {
    amount: number
    transactionTitle: string
    transactionType: 'debit' | 'credit'
    transactionDate: Date
    transactionMode: string
    tags: string[]
    counterparty?: string
  }
}

export interface CreateLoanFormState
  extends
    Partial<ReturnType<typeof z.treeifyError<LoanPayload>>>,
    CommonResponse {
  data?: CreatedLoanData
}

export const createLoan = async (
  _prevState: CreateLoanFormState,
  formData: FormData
): Promise<CreateLoanFormState> => {
  const session = await validateUserSession()
  if (!session.success) return session

  const user = session.data

  const loanPayload = {
    amount: formData.get('amount'),
    transactionTitle: formData.get('transactionTitle'),
    transactionMode: formData.get('transactionMode'),
    transactionDate: formData.get('transactionDate'),
    tags: formData.getAll('tags'),
    counterparty: formData.get('counterparty') ?? undefined,
    loanDirection: formData.get('loanDirection')
  }

  const result = loanPayloadSchema.safeParse(loanPayload)

  if (!result.success) {
    return { success: false, ...z.treeifyError(result.error) }
  }

  const transactionType =
    result.data.loanDirection === 'lent' ? 'debit' : 'credit'
  const transaction = new Transaction({
    userId: user._id,
    transactionType,
    amount: result.data.amount,
    transactionTitle: result.data.transactionTitle,
    transactionMode: result.data.transactionMode,
    transactionDate: result.data.transactionDate,
    tags: result.data.tags,
    counterparty: result.data.counterparty
  })

  try {
    await transaction.save()
  } catch (err) {
    console.log('Failed to create loan transaction', err)
    return { success: false, error: 'Unable to create loan' }
  }

  const loan = new Loan({
    loanTransaction: transaction._id,
    loanDirection: result.data.loanDirection
  })

  try {
    await loan.save()
  } catch (err) {
    console.log('Failed to create loan', err)
    try {
      await Transaction.deleteOne({ _id: transaction._id, userId: user._id })
    } catch (cleanupError) {
      console.error(
        'Failed to remove transaction after loan creation failed:',
        cleanupError
      )
    }
    return { success: false, error: 'Unable to create loan' }
  }

  return {
    success: true,
    data: {
      loanDirection: loan.loanDirection,
      loanStatus: loan.loanStatus,
      loanPayments: [],
      loanTransaction: {
        amount: transaction.amount,
        transactionTitle: transaction.transactionTitle,
        transactionType,
        transactionDate: transaction.transactionDate,
        transactionMode: transaction.transactionMode,
        tags: transaction.tags ?? [],
        counterparty: transaction.counterparty
      }
    }
  }
}
