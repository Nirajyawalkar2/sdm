import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, ArrowRight, Cpu } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import { TiltCard3D } from '../components/MotionPrimitives';

export default function BlogsPage() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    fetch('/api/blogs').then((r) => r.json()).then(setBlogs).catch(() => {});
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <SeoHead
        title="ny Engineering Lab — Technical Gaming Hardware Blogs"
        description="Deep technical articles on 8000Hz polling rate physics, Hall-Effect magnetic keyboard switches, and planar magnetic HRTF spatial audio."
        keywords="8000Hz polling rate, hall effect keyboard, rapid trigger, planar magnetic headset, gaming hardware engineering blog, ny"
      />

      <div className="max-w-2xl mb-10">
        <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-cyan-600 dark:text-cyan-400 mb-2">
          <Cpu className="w-4 h-4" /> ny Engineering Lab
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
          Technical Hardware Blogs
        </h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          In-depth engineering breakdowns, latency benchmarks, and acoustic physics written for competitive gamers.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
        {blogs.map((blog, idx) => (
          <TiltCard3D key={blog.id} delay={idx * 0.08} maxTilt={8} scale={1.03}>
            <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md shadow-sm hover:shadow-xl transition-all">
              <Link to={`/blogs/${blog.slug}`} className="relative aspect-[16/9] overflow-hidden bg-slate-900">
                <img
                  src={blog.cover_image}
                  alt={blog.title}
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="card-scanline" />
              </Link>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between text-xs font-mono text-cyan-600 dark:text-cyan-400 mb-3">
                  <span>{blog.category}</span>
                  <span className="inline-flex items-center gap-1 text-slate-500">
                    <Clock className="w-3.5 h-3.5" /> {blog.read_time}
                  </span>
                </div>
                <Link to={`/blogs/${blog.slug}`}>
                  <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white group-hover:text-cyan-500 transition-colors">
                    {blog.title}
                  </h2>
                </Link>
                <p className="mt-3 text-sm text-slate-600 dark:text-slate-400 flex-1 leading-relaxed">
                  {blog.excerpt}
                </p>
                <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                  <span className="text-slate-500">{blog.author} · {blog.published_at}</span>
                  <Link
                    to={`/blogs/${blog.slug}`}
                    className="inline-flex items-center gap-1 font-bold text-cyan-600 dark:text-cyan-400 hover:underline"
                  >
                    Read <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          </TiltCard3D>
        ))}
      </div>
    </div>
  );
}
