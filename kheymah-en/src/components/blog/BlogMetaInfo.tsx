import { CalendarIcon, UserIcon } from "@heroicons/react/24/outline";

interface BlogMetaInfoProps {
  date: string;
  views: number;
  author: string;
}

const BlogMetaInfo = ({ date, views, author }: BlogMetaInfoProps) => {
  console.log(views ,date);

  return (
    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-8">
      <div className="flex items-center">
        <UserIcon className="w-4 h-4 ml-1" />
        <span>{author}</span>
      </div>

      <div className="flex items-center">
        <CalendarIcon className="w-4 h-4 ml-1" />
        <time dateTime={date}>{date.split("-").join("/")}</time>
      </div>

      {/* <div className="flex items-center">
        <EyeIcon className="w-4 h-4 ml-1" />
        <span>{views.toLocaleString()} بازدید</span> 
      </div> */}
    </div>
  );
};

export default BlogMetaInfo;
