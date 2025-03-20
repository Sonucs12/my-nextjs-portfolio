import Link from "next/link";

function SocialsIcons({ icons }) {
  return (
    <div className="flex space-x-2">
      {icons.map((icon, index) => (
        <Link
          key={index}
          href={icon.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${icon.href}`}
          className="border border-gray-400 dark:border-gray-400
        inline-block p-2 rounded-full text-xl 
        text-gray-100 
        transition duration-300 transform 
        hover:scale-110 hover:shadow-lg 
       bg-gradient-to-r from-blue-500 to-purple-500 
       hover:from-indigo-500 hover:to-pink-500 
        hover:text-white"
        >
          {icon.icon}
        </Link>
      ))}
    </div>
  );
}

export default SocialsIcons;
