import { useParams, Link } from 'react-router-dom';
import { blogPosts } from '../data/dummyData';
import { ArrowLeft, Calendar, Clock, User } from 'lucide-react';
import NotFound from './NotFound';

export default function BlogDetail() {
  const { id } = useParams<{ id: string }>();
  const post = blogPosts.find(p => p.id === Number(id));

  if (!post) {
    return <NotFound />;
  }

  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <div className="container mx-auto px-6 md:px-8 max-w-4xl">
        <Link 
          to="/blog" 
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors mb-8 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to all posts
        </Link>
        
        {/* Header Section */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-6">
            <span className="px-3 py-1 bg-slate-100 text-slate-900 text-xs font-bold rounded-md uppercase tracking-wider">
              {post.category}
            </span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-950 mb-8 font-heading tracking-tight leading-[1.1]">
            {post.title}
          </h1>
          
          <div className="flex flex-wrap items-center gap-6 text-sm text-slate-500 font-medium">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span>{post.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>{post.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>{post.readTime}</span>
            </div>
          </div>
        </div>

        <div className="w-full h-[400px] md:h-[500px] rounded-2xl overflow-hidden mb-12 shadow-sm border border-slate-200">
          <img 
            src={post.image} 
            alt={post.title} 
            className="w-full h-full object-cover transition-all duration-700"
          />
        </div>

        {/* Content Section */}
        <div className="prose prose-slate prose-lg max-w-none prose-headings:font-heading prose-headings:font-bold prose-headings:text-slate-950 prose-h2:text-3xl prose-h3:text-2xl prose-a:text-primary-600 hover:prose-a:text-primary-700 prose-img:rounded-2xl prose-li:marker:text-primary-500">
          <p className="text-xl text-slate-600 font-medium leading-relaxed mb-10 pb-10 border-b border-slate-200">
            {post.excerpt}
          </p>
          <div 
            className="text-slate-600 leading-relaxed space-y-6"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </div>
      </div>
    </div>
  );
}
