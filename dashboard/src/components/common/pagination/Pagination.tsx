import { useFrappeGetDocCount, type Filter } from 'frappe-react-sdk'
import PageSelector from './PageSelector'

type Props = {
    doctype: string,
    filters?: Filter[],
    pageLimitStart: number
    setPageLimitStart: React.Dispatch<React.SetStateAction<number>>
}

const Pagination = ({ doctype, filters, pageLimitStart, setPageLimitStart }: Props) => {

    const PAGE_LENGTH = 10

    const { data } = useFrappeGetDocCount(doctype, filters) 

    // console.log(data);

    const totalPages = Math.ceil((data ?? 0) / PAGE_LENGTH)

    const currentPage = pageLimitStart / PAGE_LENGTH

    const next = () => {
        setPageLimitStart((p) => {
            const newPageLimitStart = p + PAGE_LENGTH
            if (newPageLimitStart > (data ?? 0)) {
                return p
            }
            return newPageLimitStart
        })
    }


    const previous = () => {
        setPageLimitStart((p) => {
            const newPageLimitStart = p - PAGE_LENGTH
            if (newPageLimitStart < 0) {
                return p
            }
            return newPageLimitStart
        })

    }

    return (
        <PageSelector
            currentPage={currentPage}
            totalPages={totalPages}
            previous={previous}
            next={next}
        />
    )
}

export default Pagination