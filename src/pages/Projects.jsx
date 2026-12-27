import { Link, Outlet } from 'react-router-dom';

const Projects = () => {
  return (
    <main className="flex flex-col items-center justify-center h-[80vh] bg-gray-950 text-gray-100 px-4 text-center">
      <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-8">Projects</h1>

      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <Link to="notes" className="px-6 py-3 bg-gray-900 border border-gray-800 hover:bg-gray-800 hover:text-white text-gray-300 font-medium rounded-md transition-colors">Notes</Link>
        <Link to="gallery" className="px-6 py-3 bg-gray-900 border border-gray-800 hover:bg-gray-800 hover:text-white text-gray-300 font-medium rounded-md transition-colors">Gallery</Link>
        <Link to="cards" className="px-6 py-3 bg-gray-900 border border-gray-800 hover:bg-gray-800 hover:text-white text-gray-300 font-medium rounded-md transition-colors">Cards</Link>
      </div>

      <div className="w-full max-w-lg min-h-50 bg-gray-900 border border-gray-800 rounded-xl p-6 flex items-center justify-center shadow-lg">
        <Outlet />
      </div>
    </main>
  );
};

export default Projects;