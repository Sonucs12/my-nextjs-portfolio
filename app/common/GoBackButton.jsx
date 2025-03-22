'use client'; 
import { useRouter } from 'next/navigation';
import { FaArrowLeft } from 'react-icons/fa'; 
const GoBackButton = () => {
  const router = useRouter();

  return (
    <button
      onClick={() => router.back()}
      className="flex items-center px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none"
    >
      <FaArrowLeft className="mr-2" />
      Go Back
    </button>
  );
};

export default GoBackButton;
