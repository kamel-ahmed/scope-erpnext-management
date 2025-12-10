import { AlertCircle, SignalHigh, SignalLow, SignalMedium } from 'lucide-react'
import type { Task } from '../../../../types/Projects/Task'

type Props = {
    priority: Task['priority']
}

const PriorityIcon = ({ priority }: Props) => {
  if (priority === "Urgent") {
        return (<AlertCircle size={22} className='fill-red-400 text-white m-1' />)
    } else if (priority === "High") {
        return (<SignalHigh size={22} className=' text-gray-700 dark:text-white m-1' />)
    } else if (priority === "Medium") {
        return (<SignalMedium size={22} className=' text-gray-700 dark:text-white m-1' />)
    } else if (priority === "Low") {
        return (<SignalLow size={22} className=' text-gray-700 dark:text-white m-1' />)
    } else {
        return (<AlertCircle size={22} className='text-gray-700 dark:text-white m-1' />)
    }
}

export default PriorityIcon