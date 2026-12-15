import React from 'react';
import { notFound } from 'next/navigation';
import { mockArticles } from '@/lib/mock-data';
import { NewsArticle } from '@/components/news/NewsArticle';

interface PageProps {
  params: { slug: string };
}

export default async function ArticlePage({ params }: PageProps) {
  const found = mockArticles.find((article) => article.slug === params.slug || article.id === params.slug);
  if (!found) notFound();

  return (
    <div className="py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <NewsArticle article={found} />
      </div>
    </div>
  );
}
