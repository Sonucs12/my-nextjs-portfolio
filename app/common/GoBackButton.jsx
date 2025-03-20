"use client";

import { useRouter } from "next/navigation";
import { FaArrowLeft } from "react-icons/fa";

function GoBackButton() {
  const router = useRouter();

  const handleBack = () => {
    router.back();
  };

  return (
    <button
      onClick={handleBack}
      className="hidden md:flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-400 transition-all duration-300 cursor-pointer fixed top-8"
    >
      <FaArrowLeft className="md:text-md text-xs" />
      <span className="md:text-md text-xs font-medium">Back</span>
    </button>
  );
}

export default GoBackButton;
