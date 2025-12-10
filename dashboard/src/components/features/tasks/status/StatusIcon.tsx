// import React from 'react'
import { AlertCircle, BanknoteX, ChevronsLeftRightEllipsis, ClipboardCheck, ClipboardClock, LayoutTemplate, LockOpen, X } from 'lucide-react'
import type { Task } from '../../../../types/Projects/Task'

type Props = {
    status:Task['status']
}
// "Open" | "Working" | "Pending Review" | "Overdue" | "Template" | "Completed" | "Cancelled" | undefined

const StatusIcon = ({status}: Props) => {
 if (status === "Open") {
        return (<LockOpen size={18} className=' m-1' />)
    } else if (status === "Working") {
        return (<ChevronsLeftRightEllipsis size={20} className=' text-gray-700 dark:text-white m-1' />)
    } else if (status === "Pending Review") {
        return (<ClipboardClock size={20} className=' text-gray-700 dark:text-white m-1' />)
    } else if (status === "Overdue") {
        return (<BanknoteX size={20} className=' text-gray-700 dark:text-white m-1' />)
    } else if (status === "Template") {
        return (<LayoutTemplate size={20} className=' text-gray-700 dark:text-white m-1' />)
    } else if (status === "Completed") {
        return (<ClipboardCheck size={20} className=' text-gray-700 dark:text-white m-1' />)
    } else if (status === "Cancelled") {
        return (<X size={20} className=' text-gray-700 dark:text-white m-1' />)
    } else {
        return (<AlertCircle size={20} className='text-gray-700 dark:text-white m-1' />)
    }
}

export default StatusIcon