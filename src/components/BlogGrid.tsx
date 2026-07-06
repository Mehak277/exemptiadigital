import BlogCard from './BlogCard';

interface BlogGridProps {
  posts: any[];
}

export default function BlogGrid({ posts }: BlogGridProps) {
  if (posts.length === 0) {
    return (
      <div className="py-20 text-center">
        <h3 className="text-2xl font-bold text-slate-900 mb-2 font-heading">No posts found</h3>
        <p className="text-slate-500">Try adjusting your search or category filters.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {posts.map((post) => (
        <BlogCard key={post.id} post={post} />
      ))}
    </div>
  );
}
