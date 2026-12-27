import { useContext } from 'react'
import { AboutContextData } from '../context/AboutContext';

const skills = [
  'HTML5',
  'CSS3',
  'JavaScript',
  'Tailwind CSS',
  'React',
  'Redux Toolkit',
  'Next.js',
  'Node.js',
  'Express',
  'MongoDB',
];

const About = () => {

  const getContext = useContext(AboutContextData)

  return (
    <main className="flex flex-col items-center justify-center h-[80vh] bg-gray-950 text-gray-100 px-4 py-12 text-center">
      <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
        About Me
      </h1>

      <p className="text-gray-400 text-lg max-w-lg mb-6 leading-relaxed">
        {getContext?.about}
      </p>

      <div className="flex flex-wrap justify-center gap-2 max-w-md">
        {skills.map((skill) => (
          <span
            key={skill}
            className="px-3 py-1 bg-gray-900 border border-gray-800 text-gray-300 text-sm font-medium rounded-full"
          >
            {skill}
          </span>
        ))}
      </div>
    </main>
  )
}

export default About