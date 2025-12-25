import { Alert, AlertDescription, AlertTitle } from '../ui/alert'
import { Terminal } from 'lucide-react'

type Props = {
    message?: string
    exception?: string
}

const ErrorAlert = ({ message  , exception }: Props) => {
    return (
        <div className=" w-[100%]  gap-4">
            <Alert variant="destructive" >
                <Terminal />
                <AlertTitle className='text-xl mb-5'>ERROR MESSAGE</AlertTitle>
                <AlertDescription className='text-lg'>
                    {message} <br></br>
                    {exception}
                </AlertDescription>
            </Alert>
        </div>
    )
}

export default ErrorAlert