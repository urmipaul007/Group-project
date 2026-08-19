import React from 'react';
import { ChevronRight } from 'lucide-react';
import ArticleCard from '../components/ArticleCard';
import { articles } from '../data/articles';

const MoreGuides = () => {
  // Taking the rest of the articles for this section
  const guides = articles.slice(7);

  return (
    <section className="container section-spacing">
      <div className="section-title">
        <h2>More Guides</h2>
        <ChevronRight size={20} />
      </div>
      <div className="grid-4">
        {guides.map((article) => (
          <ArticleCard key={article.id} {...article} />
        ))}
      </div>
    </section>
  );
};

export default MoreGuides;
