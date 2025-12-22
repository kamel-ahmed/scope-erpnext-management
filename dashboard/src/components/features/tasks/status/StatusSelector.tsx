// import React from 'react'
import { DropdownMenu, DropdownMenuContent, DropdownMenuCheckboxItem, DropdownMenuTrigger } from "../../../../components/ui/dropdown-menu"
import StatusIcon from './StatusIcon'
import type { Task } from '../../../../types/Projects/Task'
import { useFrappeUpdateDoc } from "frappe-react-sdk"
import { toast } from "sonner"
import { ChevronsLeftRightEllipsis, LockOpen } from "lucide-react"

type Props = {
    status: Task['status']
    taskID: Task['name']
    mutate: () => void
}

const StatusSelector = ({ status, taskID, mutate }: Props) => {

    const { updateDoc } = useFrappeUpdateDoc<Task>()

    const onStatusChange = (status: "Open" | "Working" | "Pending Review" | "Overdue" | "Template" | "Completed" | "Cancelled" | undefined) => {

        updateDoc("Task", taskID, {
            status: status
        }).then(() => {
            toast.success(`${taskID} Status Changed to: ${status}`, {
                position: "top-center",
                className: "dark:bg-gray-600"
            });
            mutate()
        }).catch((error) => {
            toast.error(error.message ,{
                position: "top-center",
                className:"bg-red-600"
            })
        })

    }

    return (
        <div className="py-1 items-center shadow-xs/60 dark:shadow-cyan-500/100 dark:hover:bg-gray-400">

            <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center w-[135px] ">
                    <StatusIcon status={status} />
                    <p className="text-sm" >{status}</p>
                </DropdownMenuTrigger>

                <DropdownMenuContent className="w-55 dark:bg-gray-600">

                    <DropdownMenuCheckboxItem
                        disabled={status === "Open"}
                        checked={status === "Open"}
                        onCheckedChange={() => onStatusChange("Open")}
                        className='dark:hover:bg-gray-800'
                    >
                        <StatusIcon status="Open" />
                        <span>Open</span>
                    </DropdownMenuCheckboxItem>

                    <DropdownMenuCheckboxItem
                        disabled={status === "Working"}
                        checked={status === "Working"}
                        onCheckedChange={() => onStatusChange("Working")}
                        className='dark:hover:bg-gray-800'
                    >
                        <StatusIcon status="Working" />
                        <span>Working</span>
                    </DropdownMenuCheckboxItem>

                    <DropdownMenuCheckboxItem
                        disabled={status === "Pending Review"}
                        checked={status === "Pending Review"}
                        onCheckedChange={() => onStatusChange("Pending Review")}
                        className='dark:hover:bg-gray-800 '
                    >
                        <StatusIcon status="Pending Review" />
                        <span>Pending Review</span>
                    </DropdownMenuCheckboxItem>

                    <DropdownMenuCheckboxItem
                        disabled={status === "Overdue"}
                        checked={status === "Overdue"}
                        onCheckedChange={() => onStatusChange("Overdue")}
                        className='dark:hover:bg-gray-800'
                    >
                        <StatusIcon status="Overdue" />
                        <span>Overdue</span>
                    </DropdownMenuCheckboxItem>

                    <DropdownMenuCheckboxItem
                        disabled={status === "Template"}
                        checked={status === "Template"}
                        onCheckedChange={() => onStatusChange("Template")}
                        className='dark:hover:bg-gray-800'
                    >
                        <StatusIcon status="Template" />
                        <span>Template</span>
                    </DropdownMenuCheckboxItem>

                    <DropdownMenuCheckboxItem
                        disabled={status === "Completed"}
                        checked={status === "Completed"}
                        onCheckedChange={() => onStatusChange("Completed")}
                        className='dark:hover:bg-gray-800'
                    >
                        <StatusIcon status="Completed" />
                        <span>Completed</span>
                    </DropdownMenuCheckboxItem>

                    <DropdownMenuCheckboxItem
                        disabled={status === "Cancelled"}
                        checked={status === "Cancelled"}
                        onCheckedChange={() => onStatusChange("Cancelled")}
                        className='dark:hover:bg-gray-800'
                    >
                        <StatusIcon status="Cancelled" />
                        <span>Cancelled</span>
                    </DropdownMenuCheckboxItem>

                </DropdownMenuContent>

            </DropdownMenu>
        </div>

    )
}

export default StatusSelector