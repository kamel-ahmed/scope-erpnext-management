import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "../../../../components/ui/popover"
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "../../../../components/ui/command"
import { PlusIcon } from "lucide-react"
import { useFrappeGetDocList, useFrappeUpdateDoc } from "frappe-react-sdk"
import { useState } from "react"

type Props = {
    taskID: string
    mutate: () => void
}


const NewAssign = ({ taskID, mutate }: Props) => {


    const { data: users } = useFrappeGetDocList('User', {
        fields: ['name']
    })

    const { updateDoc } = useFrappeUpdateDoc()
    const [openPopover , setOpenPopover] = useState(false)
    // const [assign, setAssign] = useState("")

    const assignUser = (value: string) => {
        // console.log("assigning user:", value, "to task:", taskID)
        updateDoc('Task', taskID, {
            _assign: value
        }).then(() => {
            
            setOpenPopover(!openPopover)
            console.log("assign= " , value);
            // console.log("task", taskID, "assigned to:", value);
            mutate()
        })
    }

    return (
        <Popover open={openPopover} onOpenChange={setOpenPopover}>
            <PopoverTrigger>
                <PlusIcon className="mr-5" />
            </PopoverTrigger>
            <PopoverContent>
                {/* <Label>select user</Label>
                <Input type="text" /> */}
                <Command className="">
                    <CommandInput placeholder="Type a command or search..." />
                    <CommandList>
                        <CommandEmpty>No results found.</CommandEmpty>
                        <CommandGroup heading="Users">

                            {users?.map((u: any) => (
                                <CommandItem key={u.name} value={u.name} onSelect={() => assignUser(u.name)}>
                                    <span>{u.name}</span>
                                </CommandItem>

                            ))}


                        </CommandGroup>

                    </CommandList>
                </Command>


            </PopoverContent>
        </Popover>
    )
}

export default NewAssign