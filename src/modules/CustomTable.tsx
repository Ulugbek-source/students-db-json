import type { StudentType } from '@/@types/StudentType'
import { Button } from '@/components/ui/button'
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from '@/components/ui/table'
import { useQueryClient } from '@tanstack/react-query'
import { EllipsisVertical } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export function CustomTable({ data }: { data: StudentType[] }) {
	const navigate = useNavigate()

	const queryClient = useQueryClient()

	function handleClickMore(id: string | undefined) {
		queryClient.invalidateQueries({ queryKey: ['student-more'] })
		navigate(`/student/${id}`)
	}
	return (
		<Table>
			<TableHeader>
				<TableRow>
					<TableHead className='w-[100px]'>ID</TableHead>
					<TableHead>FirstName</TableHead>
					<TableHead>LastName</TableHead>
					<TableHead className='text-center'>Age</TableHead>
					<TableHead className='text-right'>Study</TableHead>
					<TableHead className='text-right'>Action</TableHead>
				</TableRow>
			</TableHeader>
			<TableBody>
				{data.map((item, index) => (
					<TableRow key={item.id}>
						<TableCell className='font-medium'>{index + 1}</TableCell>
						<TableCell className='font-medium'>{item.firstName}</TableCell>
						<TableCell>{item.lastName}</TableCell>
						<TableCell className='text-center'>{item.age}</TableCell>
						<TableCell className='text-right'>{item.study}</TableCell>
						<TableCell className='text-right'>
							<Button
								onClick={() => handleClickMore(item.id)}
								className='bg-slate-800 cursor-pointer'
								size={'icon'}
							>
								<EllipsisVertical />
							</Button>
						</TableCell>
					</TableRow>
				))}
			</TableBody>
		</Table>
	)
}
