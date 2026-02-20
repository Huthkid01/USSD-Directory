import React from 'react';

const Filter = ({ categories, activeCategory, setActiveCategory }) => {
  return (
    <div className="flex flex-nowrap md:flex-wrap gap-2 md:justify-center overflow-x-auto no-scrollbar md:overflow-visible w-full">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => setActiveCategory(category)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 whitespace-nowrap flex-shrink-0 ${
            activeCategory === category
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20'
              : 'bg-slate-800/80 backdrop-blur-sm text-slate-400 hover:bg-slate-700 hover:text-white border border-slate-700'
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default Filter;
