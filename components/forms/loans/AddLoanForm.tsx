'use client'

import { PlusIcon } from 'lucide-react'
import { toast } from '@/components/ui/toast'
import { useActionState, useEffect } from 'react'
import SelectTags from '@/components/select/SelectTags'
import SelectTransactionMode from '@/components/select/SelectTransactionMode'
import { Button } from '@/components/ui/button'
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldTitle
} from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Kbd } from '@/components/ui/kbd'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { createLoan, CreateLoanFormState } from '@/lib/actions/loan'

const AddLoanForm = ({ onSuccess }: { onSuccess?: () => void }) => {
  const initialState: CreateLoanFormState = { success: false }
  const [state, createLoanAction, pending] = useActionState(
    createLoan,
    initialState
  )

  useEffect(() => {
    if (state.success) {
      toast.add({ type: 'success', description: 'Loan added successfully' })
      onSuccess?.()
    } else if (state.error) {
      toast.add({ type: 'error', description: 'Could not save loan' })
      console.error(state)
    }
  }, [state, onSuccess])

  return (
    <div className='w-full p-6'>
      <form id='newLoanForm' action={createLoanAction}>
        <FieldGroup>
          <Field>
            <FieldLabel>Loan Direction</FieldLabel>
            <RadioGroup
              name='loanDirection'
              className='flex flex-row gap-4'
              defaultValue='lent'
            >
              <FieldLabel htmlFor='lent'>
                <Field orientation='horizontal'>
                  <RadioGroupItem value='lent' id='lent' />
                  <FieldContent>
                    <FieldTitle>Lent</FieldTitle>
                  </FieldContent>
                </Field>
              </FieldLabel>
              <FieldLabel htmlFor='borrowed'>
                <Field orientation='horizontal'>
                  <RadioGroupItem value='borrowed' id='borrowed' />
                  <FieldContent>
                    <FieldTitle>Borrowed</FieldTitle>
                  </FieldContent>
                </Field>
              </FieldLabel>
            </RadioGroup>
            <FieldError>
              {state.properties?.loanDirection?.errors?.[0]}
            </FieldError>
          </Field>

          <div className='grid w-full gap-8 sm:grid-cols-2'>
            <Field>
              <FieldLabel htmlFor='amount'>Amount</FieldLabel>
              <Input
                className='no-spinner'
                type='number'
                name='amount'
                id='amount'
                min={1}
                required
              />
              <FieldError>{state.properties?.amount?.errors?.[0]}</FieldError>
            </Field>
            <Field>
              <FieldLabel htmlFor='transactionTitle'>Description</FieldLabel>
              <Input
                id='transactionTitle'
                name='transactionTitle'
                type='text'
                required
              />
              <FieldError>
                {state.properties?.transactionTitle?.errors?.[0]}
              </FieldError>
            </Field>
            <Field>
              <FieldLabel htmlFor='transactionDate'>Date</FieldLabel>
              <Input
                type='datetime-local'
                name='transactionDate'
                id='transactionDate'
                required
              />
              <FieldError>
                {state.properties?.transactionDate?.errors?.[0]}
              </FieldError>
            </Field>
            <Field>
              <FieldLabel htmlFor='transactionMode'>Payment Method</FieldLabel>
              <SelectTransactionMode
                name='transactionMode'
                id='transactionMode'
                required
              />
              <FieldError>
                {state.properties?.transactionMode?.errors?.[0]}
              </FieldError>
            </Field>
            <Field>
              <FieldLabel htmlFor='tags'>Tags</FieldLabel>
              <SelectTags name='tags' id='tags' />
              <FieldDescription>
                Type a tag and press <Kbd>Enter</Kbd> or <Kbd>,</Kbd> to add it
              </FieldDescription>
              <FieldError>{state.properties?.tags?.errors?.[0]}</FieldError>
            </Field>
            <Field>
              <FieldLabel htmlFor='counterparty'>Other Party</FieldLabel>
              <Input
                type='text'
                name='counterparty'
                id='counterparty'
                placeholder='Enter person or organization'
              />
              <FieldError>
                {state.properties?.counterparty?.errors?.[0]}
              </FieldError>
            </Field>
          </div>

          <Field
            orientation='horizontal'
            className='mt-4 flex items-center justify-center'
          >
            <Button type='submit' disabled={pending} className='max-w-sm'>
              <PlusIcon className='mr-2 h-5 w-5' />
              Add Loan
            </Button>
          </Field>
        </FieldGroup>
      </form>
    </div>
  )
}

export default AddLoanForm
