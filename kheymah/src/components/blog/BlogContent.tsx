interface BlogContentProps {
  content: string;
}

const BlogContent = ({ content }: BlogContentProps) => {
  const processContent = (html: string) => {
    const processedHtml = html.replace(
      /src="\/uploads\/ckeditor\//g,
      'src="https://admin.kheymah.com/uploads/ckeditor/',
    );
    return processedHtml;
  };

  return (
    <div className="prose leading-8 max-w-none prose-lg prose-headings:text-gray-800 prose-p:text-gray-600 prose-a:text-cyan-600 hover:prose-a:text-cyan-700 prose-img:rounded-lg prose-img:shadow-md prose-img:mx-auto text-gray-700">
      <div
        className="blog-content"
        dangerouslySetInnerHTML={{ __html: processContent(content) }}
      />
    </div>
  );
};

export default BlogContent;
