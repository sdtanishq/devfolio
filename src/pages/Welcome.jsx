import { useState } from "react"
import { useNavigate, useParams } from "react-router-dom"

const Welcome = () => {

    const { user } = useParams()
    const [name, setName] = useState('')
    const navigate = useNavigate()

    const handleSubmit = (e) => {
        e.preventDefault()
        if (name.trim()) {
            navigate(`/welcome/${encodeURIComponent(name.trim())}`)
            setName('')
        }
    }

    return (
        <main className="flex flex-col items-center justify-center min-h-[80vh] bg-gray-950 text-gray-100 px-4 text-center">
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
                {user ? `Welcome, ${user}` : "Enter your name below to get started"}
            </h1>

            {!user && <form onSubmit={handleSubmit} className='flex gap-2 mt-5'>
                <input onChange={e => setName(e.target.value)} value={name} className="px-4 py-2 rounded-lg bg-gray-900 border border-gray-800 text-gray-100 focus:outline-none focus:border-gray-600" type="text" placeholder="Enter your name" />
                <button className="px-4 py-2 bg-gray-100 text-gray-950 font-medium rounded-lg hover:bg-gray-200 transition-colors" type="submit">Submit</button>
            </form>}
        </main>
    )
}
export default Welcome