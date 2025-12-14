import { useFrappeGetDoc } from "frappe-react-sdk";
import { Avatar, AvatarFallback, AvatarImage } from "../../../../components/ui/avatar"
import NewAssign from "./NewAssign";
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "../../../../components/ui/tooltip"

type Props = {
    users?: string
}

const UserAssignees = ({ users }: Props) => {

    const userIDs = JSON.parse(users || '[]')

    return (
        <>
            <div className="*:data-[slot=avatar]:ring-background flex -space-x-1 *:data-[slot=avatar]:ring-2 ">
                {userIDs?.map((u: string) => (
                    <UserAvatar user={u} key={u} />
                )
                )}
            </div>
            {/* <NewAssign /> */}

        </>
    )
}


const UserAvatar = ({ user }: { user: string }) => {

    const { data } = useFrappeGetDoc('User', user)

    return (
        <>
            <Tooltip>
                <TooltipTrigger>
                    <Avatar className="w-8 h-8 cursor-pointer">
                        <AvatarImage src={`${data?.user_image}`} alt={data?.full_name} />
                        <AvatarFallback>{user.slice(0, 1)}</AvatarFallback>
                    </Avatar>

                </TooltipTrigger>
                <TooltipContent>
                    <p>{user}</p>
                </TooltipContent>
            </Tooltip>

        </>
    )
}

export default UserAssignees