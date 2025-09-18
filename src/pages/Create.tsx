import type { StudentType } from '@/@types/StudentType'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { instance } from '@/hooks/instance'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { MoveLeft } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'

const Create = () => {
	const navigate = useNavigate()
	const queryClient = useQueryClient()
	const [firstName, setFirstName] = useState<string>('')
	const [lastName, setLastName] = useState<string>('')
	const [age, setAge] = useState<string>('')
	const [study, setStudy] = useState<string>('')
	const [region, setRegion] = useState<string>('')

	const createStudent = useMutation({
		mutationFn: (body: StudentType) => instance().post('/students', body),
		onSuccess: () => {
			toast('Created', {
				description: 'Student created',
				position: 'top-center',
				action: {
					label: 'Undo',
					onClick: () => console.log('Undo'),
				},
			})
			queryClient.invalidateQueries({ queryKey: ['students'] })
			setTimeout(() => {
				navigate(-1)
			}, 800)
		},
	})

	function handleCreateStudent(e: FormEvent<HTMLFormElement>) {
		e.preventDefault()
		const data = {
			firstName,
			lastName,
			age,
			study,
			region,
		}
		createStudent.mutate(data)
	}
	return (
		<form
			onSubmit={handleCreateStudent}
			autoComplete='off'
			className='p-7 w-[900px] rounded-md bg-slate-800 mx-auto mt-5'
		>
			<div className='justify-between flex'>
				<div className='flex items-center gap-[10px]'>
					<button
						type='button'
						className='cursor-pointer'
						onClick={() => navigate(-1)}
					>
						<MoveLeft color='white' />
					</button>
					<h2 className='font-bold text-[25px] text-white'>Create</h2>
				</div>
				<Button className='cursor-pointer' variant={'outline'}>
					Save
				</Button>
			</div>
			<div className='flex justify-between mt-[20px]'>
				<div className='w-[45%] space-y-[20px]'>
					<Input
						value={firstName}
						onChange={e => setFirstName(e.target.value)}
						className='text-white'
						placeholder='FirstName'
					/>
					<Input
						value={lastName}
						onChange={e => setLastName(e.target.value)}
						className='text-white'
						placeholder='LastName'
					/>
					<Input
						value={age}
						onChange={e => setAge(e.target.value)}
						className='text-white'
						placeholder='Age'
					/>
				</div>
				<div className='w-[45%] space-y-[20px]'>
					<Input
						value={study}
						onChange={e => setStudy(e.target.value)}
						className='text-white'
						placeholder='Study'
					/>
					<Input
						value={region}
						onChange={e => setRegion(e.target.value)}
						className='text-white'
						placeholder='Region'
					/>
				</div>
			</div>
		</form>
	)
}

export default Create
