import { useNavigate } from 'react-router-dom';

function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 px-4">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-green-700 mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-gray-800 mb-2">Page Not Found</h2>
        <p className="text-gray-600 mb-6">
          The page you're looking for doesn't exist.
        </p>
        <button
          className="px-6 py-3 bg-green-700 text-white rounded-md hover:bg-green-600 transition-colors duration-200 font-semibold cursor-pointer"
          onClick={() => navigate('/')}
        >
          Go Back Home
        </button>
      </div>
    </div>
  );
}

export default NotFoundPage;
