"use client";
import { useRouter } from "next/navigation";
import { MdArrowBack } from "react-icons/md";

const BackButton = () => {
  const router = useRouter();

  const handleBack = () => {
    if (window.history.length > 1 && document.referrer !== window.location.href) {
      router.back();
    } else {
      router.push("/");
    }
  };

  return (
    <button
      onClick={handleBack}
      className="flex items-center gap-2 px-4 py-2 font-medium rounded-lg transition-all
                 bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-white 
                 hover:bg-gray-300 dark:hover:bg-gray-700 shadow-md"
    >
      <MdArrowBack className="text-xl" />
      <span>Go Back</span>
    </button>
  );
};

export default BackButton;
