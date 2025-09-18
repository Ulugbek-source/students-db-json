import { instance } from '@/hooks/instance'
import { useQuery } from '@tanstack/react-query'
import { useParams } from 'react-router-dom'

const More = () => {
	const { id } = useParams()

	const { data: studentMore = {} } = useQuery({
		queryKey: ['student-more'],
		queryFn: () =>
			instance()
				.get(`/students/${id}`)
				.then(res => res.data),
	})
	return <div>{studentMore.firstName}</div>
}

export default More
