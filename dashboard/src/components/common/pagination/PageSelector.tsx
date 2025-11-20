import { Button } from '../../ui/button'
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react'

type Props = {
    previous: ()=> void,
    next: ()=> void,
    currentPage: number,
    totalPages: number
}

const PageSelector = ({previous , next , currentPage, totalPages}: Props) => {
  return (
    <div className='flex items-center gap-2'>
        <Button variant="outline" size="icon" disabled={currentPage ===0} onClick={previous}>
            <ChevronLeftIcon className='h-4 w-4' />
        </Button>
        <p>{currentPage + 1} of {totalPages}</p>
        <Button variant="outline" size="icon" disabled={currentPage == totalPages-1} onClick={next}>
            <ChevronRightIcon className='h-4 w-4' />
        </Button>

    </div>
  )
}

export default PageSelector