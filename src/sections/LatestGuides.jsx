import React from 'react';
import { ChevronRight } from 'lucide-react';
import ArticleCard from '../components/ArticleCard';
import { articles } from '../data/articles';

const LatestGuides = () => {
  // Taking a few articles for this section
  const guides = articles.slice(4, 7);

  return (
    <section className="container section-spacing">
      <div className="section-title">
        <h2>Latest Guides</h2>
        <ChevronRight size={20} />
      </div>
      <div className="grid-3">
        {guides.map((article, index) => (
          <ArticleCard key={article.id} {...article} large={index === 0} />
        ))}
      </div>
    </section>
  );
};

export default LatestGuides;
