import { CustomTable } from '@/modules/CustomTable'
import Header from '../modules/Header'
import { useQuery } from '@tanstack/react-query'
import { instance } from '@/hooks/instance'
import { Loader } from 'lucide-react'

const Home = () => {
	const { data: students = [], isLoading } = useQuery({
		queryKey: ['students'],
		queryFn: () =>
			instance()
				.get('/students')
				.then(res => res.data),
	})
	return (
		<div>
			<Header />
			<div className='w-full p-5'>
				{isLoading ? (
					<div className='flex justify-center'>
						<Loader />
					</div>
				) : (
					<CustomTable data={students} />
				)}
			</div>
		</div>
	)
}

export default Home
