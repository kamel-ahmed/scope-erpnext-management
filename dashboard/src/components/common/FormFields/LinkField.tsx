import { useState } from 'react'
import { Popover, PopoverContent, PopoverTrigger } from '../../ui/popover'
import { Button } from '../../ui/button'
import { Check, ChevronsUpDown } from 'lucide-react'
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '../../ui/command'
import { cn } from '../../../lib/utils'
import { useSearch } from 'frappe-react-sdk'

type Props = {
    doctype: string
    value?: string
    onChange: (value: string) => void
}


const LinkField = ({ value, onChange, doctype }: Props) => {

    const [searchValue, setSearchValue] = useState("")
    const [open, setOpen] = useState(false)

// ===================================================================================
            // to get all companies using useFrappeGetDocList
    // const { data } = useFrappeGetDocList("Company", {
    //     orFilters: [['name', 'like', `%${searchValue}%`]],
    // })
// ===================================================================================
            // to get all companies using useFrappeGetDocList
    const {data} = useSearch(doctype , searchValue)

    // console.log(data);
// ===================================================================================

    

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Button
                    variant="outline"
                    role="combobox"
                    aria-expanded={open}
                    className="justify-between text-gray-600"
                >
                    {value ? value  : `select ${doctype}`}
                    <ChevronsUpDown className="opacity-50" />
                </Button>
            </PopoverTrigger>
            <PopoverContent className="p-0">
                <Command shouldFilter={false}>
                    <CommandInput
                        className="h-9"
                        placeholder={`Search ${doctype}...`}
                        value={searchValue}
                        onValueChange={setSearchValue}
                    />
                    <CommandList>
                        <CommandEmpty>No {doctype} found.</CommandEmpty>
                        <CommandGroup>
                            {data?.message?.map((company) => (
                                <CommandItem
                                    key={company.value}
                                    value={company.value}
                                    onSelect={(currentValue) => {
                                        onChange(currentValue === value ? "" : currentValue)
                                        setOpen(false)
                                    }}
                                >
                                    {company.value}
                                    <Check
                                        className={cn(
                                            "ml-auto",
                                            value === company.value ? "opacity-100" : "opacity-0"
                                        )}
                                    />
                                </CommandItem>
                            ))}
                        </CommandGroup>
                    </CommandList>
                </Command>
            </PopoverContent>
        </Popover>
    )
}

export default LinkField