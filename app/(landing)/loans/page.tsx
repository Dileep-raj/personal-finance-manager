'use client'

import AddLoanForm from '@/components/forms/loans/AddLoanForm'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog'
import { PlusIcon } from 'lucide-react'
import { useCallback, useState } from 'react'

const LoansPage = () => {
  const [dialogOpen, setDialogOpen] = useState(false)

  const loadLoans = useCallback(async () => {
    // TODO: Get loans for the current user
  }, [])

  const handleLoanCreated = useCallback(async () => {
    await loadLoans()
    setDialogOpen(false)
  }, [loadLoans])

  return (
    <div className='container mx-auto'>
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogTrigger
          render={
            <Button variant='default' className='mb-4'>
              <PlusIcon className='mr-2 h-5 w-5' />
              Add New Loan
            </Button>
          }
        />
        <DialogContent className='sm:max-w-lg sm:p-5'>
          <DialogHeader>
            <DialogTitle>Add New Loan</DialogTitle>
            <DialogDescription>
              Enter the details for the loan.
            </DialogDescription>
          </DialogHeader>
          <div className='no-scrollbar max-h-[50vh] w-full overflow-y-auto'>
            <AddLoanForm onSuccess={handleLoanCreated} />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default LoansPage
