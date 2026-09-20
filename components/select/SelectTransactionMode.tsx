"use client"

import { PaymentMethodEnum } from "@/lib/types";
import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox";

interface PaymentMethodOption {
    readonly value: keyof typeof PaymentMethodEnum
    readonly label: (typeof PaymentMethodEnum)[keyof typeof PaymentMethodEnum]
    readonly color?: string;
    readonly isFixed?: boolean;
    readonly isDisabled?: boolean;
}

const paymentMethodOptions: readonly PaymentMethodOption[] = Object.keys(PaymentMethodEnum).map(paymentMethod => {
    const key = paymentMethod as keyof typeof PaymentMethodEnum
    return { value: key, label: PaymentMethodEnum[key] }
})

interface SelectTransactionModeProps {
    name?: string;
    id?: string;
    disabled?: boolean
    required?: boolean
    defaultValue?: keyof typeof PaymentMethodEnum
    items?: readonly PaymentMethodOption[]
}

const SelectTransactionMode = (props: SelectTransactionModeProps) => {
    return (
        <Combobox
            name={props.name ?? "transactionMode"}
            id={props.id ?? "transactionMode"}
            disabled={props.disabled ?? false}
            defaultValue={paymentMethodOptions.find((option: PaymentMethodOption) => option.value === props.defaultValue)}
            items={props.items ?? paymentMethodOptions}
            required={props.required ?? true}>
            <ComboboxInput placeholder="Select Payment Method" />
            <ComboboxContent>
                <ComboboxEmpty>No payment methods found</ComboboxEmpty>
                <ComboboxList>
                    {
                        (paymentMethod: PaymentMethodOption) => <ComboboxItem key={paymentMethod.value} value={paymentMethod}>
                            {paymentMethod.label}
                        </ComboboxItem>
                    }
                </ComboboxList>
            </ComboboxContent>
        </Combobox>
    )
}

export default SelectTransactionMode
