// import { Circle, CircleCheck } from "lucide-react"
import type { Task } from "../../types/Projects/Task"
import PrioritySelector from "../../components/features/tasks/priority/PrioritySelector"
import StatusSelector from "../../components/features/tasks/status/StatusSelector"
import UserAssignees from "../../components/features/tasks/user_assignees/UserAssignees"

type Props = {
  task: Pick<Task, 'name' | 'subject' | 'status' | 'exp_start_date' | 'exp_end_date' | 'progress' | 'priority' | '_assign' | 'description' | 'expected_time' | 'is_milestone'>,
  mutate: () => void
}

const TaskRow = ({ task, mutate }: Props) => {
  return (
    <div className="flex items-center justify-between rounded-sm space-x-1.5 p-3 border-b  hover:bg-muted dark:hover:bg-gray-600">
      <div className="flex items-center gap-5">

        {/* Task Priority */}
        <div className="flex items-center justify-center h-4 border-r-3">
          <PrioritySelector priority={task.priority} taskID={task.name} mutate={mutate} />
        </div>
        <p className="px-2 ">{task.name}</p>

        {/* Task Status  */}
        <div className="flex items-center w-[135px] h- border-r-3 hover:bg-gray-200 dark:hover:bg-gray-500">
          <StatusSelector status={task.status} taskID={task.name} mutate={mutate} />

        </div>
        <p className="w-[50px] ">{task.progress} %</p>

       

                          {/* description */}
        {/* <p className="text-sm font-medium">{task.description}</p> */}
        
        <p className="text-sm font-small w-[200px]">{task.subject}</p>
        <p className="text-sm font-small w-[100px]">{task.is_milestone === 1 ? "Milestone" : "Not Milestone"  }</p>
        {/* <p className="text-sm font-small w-[50px]">{task.expected_time}</p> */}
        {/* <p className="text-sm font-small w-[100px]">{task.exp_start_date ? task.exp_start_date : "Not Selected"}</p> */}
        {/* <p className="text-sm font-small w-[100px]">{task.exp_end_date ? task.exp_end_date : "Not Selected"}</p> */}
        {/* <p className="text-sm font-xs w-[200px]">{task.description}</p> */}

      </div>


      <div className="flex items-center space-x-3">

        <span className="text-xs text-muted-foreground font-light">
        </span>
          {/* <UserAssignees users={task._assign} taskID={task.name} mutate={mutate}/> */}
      </div>

    </div>
  )
}

export default TaskRow