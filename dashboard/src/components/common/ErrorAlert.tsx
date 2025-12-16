import { Alert, AlertDescription, AlertTitle } from '../ui/alert'
import { Terminal } from 'lucide-react'

type Props = {
    message?: string
    exception?: string
}

const ErrorAlert = ({ message  , exception }: Props) => {
    return (
        <div >
            <Alert variant="destructive" >
                <Terminal />
                <AlertTitle>ERROR MESSAGE</AlertTitle>
                <AlertDescription>
                    {message} <br></br>
                    {exception}
                </AlertDescription>
            </Alert>
        </div>
    )
}

export default ErrorAlert