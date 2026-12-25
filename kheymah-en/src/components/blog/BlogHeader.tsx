interface BlogHeaderProps {
  title: string;
}

const BlogHeader = ({ title }: BlogHeaderProps) => {
  return (
    <div className="container mx-auto px-4 relative z-10 flex flex-col pt-10">
      <h1 className="text-3xl md:text-4xl font-bold text-cyan-600 md:text-right text-center">{title}</h1>
    </div>
  );
};

export default BlogHeader;
