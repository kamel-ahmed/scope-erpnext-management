import type { Task } from "../../../types/Projects/Task"
import PrioritySelector from "./PrioritySelector"

type Props = {
  task:Pick<Task , 'name' | 'subject' | 'status' | 'exp_start_date' | 'exp_end_date' | 'progress' | 'priority'| '_assign'>,
  mutate: ()=>void
}

const TaskRow = ({task, mutate}: Props) => {
  return (
    <div className="flex gap-5 my-5 text-sm items-center">

      <div className="border rounded-sm"><PrioritySelector priority={task.priority} taskID={task.name} mutate={mutate}/></div>
      <div>{task.name}</div>
      <div>{task.subject}</div>
      <div>{task.status}</div>
      <div>{task.exp_start_date}</div>
      <div>{task.exp_end_date}</div>
      <div>{task.progress}</div>
      <div>{task._assign} </div>

             
      
    </div>
  )
}

export default TaskRow