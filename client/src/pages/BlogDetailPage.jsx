import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, User } from 'lucide-react';
import SeoHead from '../components/SeoHead';

export default function BlogDetailPage() {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);

  useEffect(() => {
    fetch(`/api/blogs/${slug}`)
      .then((r) => (r.ok ? r.json() : null))
      .then(setBlog)
      .catch(() => setBlog(null));
  }, [slug]);

  if (!blog) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center text-slate-500">
        Loading technical article...
      </div>
    );
  }

  const paragraphs = blog.content.split('\n\n');

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <SeoHead
        title={`${blog.title} | ny Tech Lab`}
        description={blog.excerpt}
        keywords={blog.meta_keywords}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'TechArticle',
          headline: blog.title,
          description: blog.excerpt,
          datePublished: blog.published_at,
          author: { '@type': 'Organization', name: blog.author }
        }}
      />

      <Link to="/blogs" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-cyan-500 mb-6">
        <ArrowLeft className="w-4 h-4" /> Back to Tech Lab
      </Link>

      <div className="space-y-4 mb-8">
        <span className="inline-block rounded-lg bg-cyan-500/10 px-3 py-1 text-xs font-mono font-bold text-cyan-600 dark:text-cyan-400">
          {blog.category}
        </span>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white leading-tight">
          {blog.title}
        </h1>
        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400 font-mono">
          <span className="inline-flex items-center gap-1.5"><User className="w-3.5 h-3.5" /> {blog.author}</span>
          <span className="inline-flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> {blog.published_at}</span>
          <span className="inline-flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {blog.read_time}</span>
        </div>
      </div>

      <div className="overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-900 mb-10 shadow-xl">
        <img src={blog.cover_image} alt={blog.title} className="w-full aspect-[16/9] object-cover" />
      </div>

      <div className="space-y-5 text-slate-700 dark:text-slate-300 leading-relaxed">
        {paragraphs.map((block, i) => {
          if (block.startsWith('## ')) {
            return (
              <h2 key={i} className="font-display text-2xl font-bold text-slate-900 dark:text-white pt-4">
                {block.replace('## ', '')}
              </h2>
            );
          }
          if (block.startsWith('### ')) {
            return (
              <h3 key={i} className="font-display text-xl font-bold text-cyan-600 dark:text-cyan-400 pt-2">
                {block.replace('### ', '')}
              </h3>
            );
          }
          if (block.startsWith('- ') || block.startsWith('1. ')) {
            const lines = block.split('\n');
            return (
              <ul key={i} className="list-disc pl-6 space-y-2">
                {lines.map((line, j) => (
                  <li key={j}>{line.replace(/^(-|\d+\.)\s+/, '').replace(/\*\*/g, '')}</li>
                ))}
              </ul>
            );
          }
          return <p key={i}>{block.replace(/\*\*/g, '')}</p>;
        })}
      </div>
    </article>
  );
}
