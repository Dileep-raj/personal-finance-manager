import mongoose, { Document, ObjectId } from 'mongoose'
import { LoanDirectionEnum, LoanStatusEnum } from '@/lib/types'

export { LoanDirectionEnum, LoanStatusEnum }

export interface ILoan {
  loanName: string
  loanStatus: LoanStatusEnum
  loanDirection: keyof typeof LoanDirectionEnum
}

export interface LoanDocument extends ILoan, Document {
  loanTransaction: ObjectId
  loanPayments: ObjectId[]
}

const loanSchema = new mongoose.Schema<LoanDocument>(
  {
    loanTransaction: {
      type: mongoose.Schema.Types.ObjectId,
      required: [true, 'Loan transaction is required'],
      ref: 'Transaction'
    },
    loanPayments: {
      type: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Transaction' }],
      default: []
    },
    loanStatus: {
      type: String,
      enum: Object.values(LoanStatusEnum),
      default: LoanStatusEnum.active,
      required: [true, 'Loan status is required']
    },
    loanDirection: {
      type: String,
      enum: Object.keys(LoanDirectionEnum),
      required: [true, 'Loan direction is required']
    }
  },
  { timestamps: true }
)

loanSchema.index({ loanTransaction: 1, createdAt: -1 })

const Loan = mongoose.models.Loan || mongoose.model('Loan', loanSchema)

export default Loan
