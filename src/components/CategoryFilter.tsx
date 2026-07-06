import { categories } from '../data/dummyData';
import { cn } from '../utils/cn';

interface CategoryFilterProps {
  activeCategory: string;
  setActiveCategory: (category: string) => void;
}

export default function CategoryFilter({ activeCategory, setActiveCategory }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => setActiveCategory(category)}
          className={cn(
            "px-5 py-2 rounded-full text-sm font-medium transition-all",
            activeCategory === category
              ? "bg-primary-600 text-white shadow-md"
              : "bg-white text-slate-600 border border-slate-200 hover:border-primary-300 hover:text-primary-600"
          )}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
