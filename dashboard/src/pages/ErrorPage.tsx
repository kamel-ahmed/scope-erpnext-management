import { SearchIcon } from "lucide-react"
import {
    Empty,
    EmptyContent,
    EmptyDescription,
    EmptyHeader,
    EmptyTitle,
} from "../components/ui/empty"

import { Link } from "react-router-dom"

const ErrorPage = () => {
    return (


        <Empty>
            <EmptyHeader >
                <EmptyTitle  className="text-4xl">404 - Not Found</EmptyTitle>
                <EmptyDescription className="text-xl">
                    The page you&apos;re looking for doesn&apos;t exist. Try searching for
                    what you need below.
                </EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
                <EmptyDescription>
                    Need help? <Link to="/">Back to Home</Link>
                </EmptyDescription>
            </EmptyContent>
        </Empty>

    )
}

export default ErrorPage