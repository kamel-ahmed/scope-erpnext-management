import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../../../../components/ui/popover"
import { Label } from "@radix-ui/react-label"
import { PlusIcon } from "lucide-react"
import { Input } from "../../../ui/input"

const NewAssign = () => {
    return (
        <Popover>
            <PopoverTrigger><PlusIcon className="mr-5" /></PopoverTrigger>
            <PopoverContent>
                <Label >select user</Label>
                <Input type="text" />

            </PopoverContent>
        </Popover>
    )
}

export default NewAssign