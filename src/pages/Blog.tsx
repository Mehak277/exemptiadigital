import { useState, useMemo, useEffect } from 'react';
import { blogPosts } from '../data/dummyData';
import FeaturedBlog from '../components/FeaturedBlog';
import BlogGrid from '../components/BlogGrid';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import CTA from '../components/CTA';

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  }, []);

  const featuredPost = blogPosts[0];
  const restPosts = blogPosts.slice(1);

  const filteredPosts = useMemo(() => {
    return restPosts.filter((post) => {
      const matchesCategory = activeCategory === "All" || post.category === activeCategory;
      const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery, restPosts]);

  return (
    <>
      <div className="pt-12 pb-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 font-heading">
              Insights & Engineering
            </h1>
            <p className="text-xl text-slate-600">
              Deep dives into AI, algorithm updates, and the future of digital marketing from the Exemptia team.
            </p>
          </div>

          {/* Featured Post - Only show if not searching/filtering */}
          {activeCategory === "All" && searchQuery === "" && (
            <FeaturedBlog post={featuredPost} />
          )}

          <div className="mb-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <CategoryFilter 
              activeCategory={activeCategory} 
              setActiveCategory={setActiveCategory} 
            />
            <SearchBar 
              searchQuery={searchQuery} 
              setSearchQuery={setSearchQuery} 
            />
          </div>

          <BlogGrid posts={filteredPosts} />
        </div>
      </div>
      <CTA />
    </>
  );
}
