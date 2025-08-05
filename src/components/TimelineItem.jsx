export default function TimelineItem({ icon, title, date, description }) {
  return (
    <div className="relative">
      <span className="absolute -left-4 top-1 flex items-center justify-center w-8 h-8 rounded-full bg-blue-500 text-white border-4 border-white dark:border-gray-900 shadow-lg animate-pulse">
        {icon}
      </span>
      <h4 className="font-semibold text-lg dark:text-white">{title}</h4>
      <p className="text-sm text-gray-500 dark:text-gray-400">{date}</p>
      <p className="mt-2 text-gray-700 dark:text-gray-300">{description}</p>
    </div>
  );
}
