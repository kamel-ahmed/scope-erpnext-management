import type { Task } from '../../../../types/Projects/Task'
import PriorityIcon from '../priority/PriorityIcon'
import { DropdownMenu, DropdownMenuContent, DropdownMenuCheckboxItem, DropdownMenuTrigger } from "../../../../components/ui/dropdown-menu"
import { useFrappeUpdateDoc } from 'frappe-react-sdk'
import { toast } from 'sonner'


type Props = {
    priority: Task['priority']
    taskID: Task['name']
    mutate: () => void
}

const PrioritySelector = ({ priority, taskID, mutate }: Props) => {


    const { updateDoc } = useFrappeUpdateDoc<Task>()

    const onPriorityChange = (priority: "Low" | "Medium" | "High" | "Urgent") => {

        updateDoc("Task", taskID, {
            priority: priority
        }).then(() => {
            toast.success(`${taskID} priority Changed to: ${priority}`, {
                position: "top-center",
                className: "dark:bg-gray-600"
            });
            mutate()
        }).catch((error) => {
            toast.warning(error.message)
        })

    }

    return (
        <div className='px-2 items-center shadow-xs/60 dark:shadow-cyan-500/100 dark:hover:bg-gray-400'>
            <DropdownMenu>
                <DropdownMenuTrigger className='  '>
                    <PriorityIcon priority={priority} />
                </DropdownMenuTrigger>

                <DropdownMenuContent className="w-40 dark:bg-gray-600">

                    <DropdownMenuCheckboxItem
                        disabled={priority === "Urgent"}
                        checked={priority === "Urgent"}
                        onCheckedChange={() => onPriorityChange("Urgent")}
                        className='dark:hover:bg-gray-800'
                    >
                        <PriorityIcon priority='Urgent' />
                        <span>Urgent</span>
                    </DropdownMenuCheckboxItem>

                    <DropdownMenuCheckboxItem
                        disabled={priority === "High"}
                        checked={priority === "High"}
                        onCheckedChange={() => onPriorityChange("High")}
                        className='dark:hover:bg-gray-800'
                    >
                        <PriorityIcon priority='High' />
                        <span>High</span>
                    </DropdownMenuCheckboxItem>

                    <DropdownMenuCheckboxItem
                        disabled={priority === "Medium"}
                        checked={priority === "Medium"}
                        onCheckedChange={() => onPriorityChange("Medium")}
                        className='dark:hover:bg-gray-800'
                    >
                        <PriorityIcon priority='Medium' />
                        <span>Medium</span>
                    </DropdownMenuCheckboxItem>

                    <DropdownMenuCheckboxItem
                        disabled={priority === "Low"}
                        checked={priority === "Low"}
                        onCheckedChange={() => onPriorityChange("Low")}
                        className='dark:hover:bg-gray-800'
                    >
                        <PriorityIcon priority='Low' />
                        <span>Low</span>
                    </DropdownMenuCheckboxItem>

                </DropdownMenuContent>


            </DropdownMenu>

        </div>
    )

}

export default PrioritySelector