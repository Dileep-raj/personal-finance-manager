export interface CommonResponse {
  success: boolean
  message?: string
  error?: string
  data?: unknown
}

export enum TransactionTypeEnum {
  debit = 'Debit',
  credit = 'Credit'
}

export enum PaymentMethodEnum {
  cash = 'Cash',
  debitcard = 'Debit Card',
  creditcard = 'Credit Card',
  upi = 'UPI',
  banktransfer = 'Bank Transfer',
  other = 'Other'
}

export enum LoanStatusEnum {
  active = 'active',
  closed = 'closed'
}

export enum LoanDirectionEnum {
  lent = 'lent',
  borrowed = 'borrowed'
}
