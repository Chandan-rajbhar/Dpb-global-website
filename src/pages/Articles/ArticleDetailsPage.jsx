import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, User } from 'lucide-react';
import editorialConsultingImg from '../../assets/editorial-consulting.jpg';
import { useData } from '../../context/DataContext';

export default function ArticleDetailsPage() {
  const { slug } = useParams();
  const { articles } = useData();

  const article = articles.find((a) => a.slug === slug);
  if (!article) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-serif text-3xl font-semibold text-[#292526]">Article Not Found</h1>
        <Link
          to="/articles"
          className="btn-rose-gradient inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Articles
        </Link>
      </div>
    );
  }

  const related = articles.filter((a) => a.id !== article.id).slice(0, 2);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <Link
        to="/articles"
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#292526]/80 hover:text-[#B64F76]"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Articles
      </Link>

      <article className="editorial-card overflow-hidden">
        <img
          src={article.image_url || editorialConsultingImg}
          alt={article.title}
          className="w-full h-72 sm:h-96 object-cover border-b border-[#EADBDD]"
        />

        <div className="p-8 sm:p-12 space-y-6">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="px-3.5 py-1 rounded-full bg-[#F8E9E9] text-[#B64F76] font-semibold">
              {article.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#292526]/65">
              <Calendar className="w-3.5 h-3.5" />
              {article.published_date}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#292526]/65">
              <Clock className="w-3.5 h-3.5" />
              {article.read_time}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#292526]/65">
              <User className="w-3.5 h-3.5" />
              {article.author}
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#292526] leading-tight">
            {article.title}
          </h1>

          <div className="text-[#292526]/85 leading-relaxed whitespace-pre-line text-base space-y-4">
            {article.content}
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="space-y-6">
          <h2 className="font-serif text-2xl font-semibold text-[#292526]">Related Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {related.map((item) => (
              <Link
                key={item.id}
                to={`/articles/${item.slug}`}
                className="editorial-card p-6 space-y-2.5 hover:border-[#B64F76]/50 transition-colors"
              >
                <span className="text-xs font-semibold text-[#B64F76]">{item.category}</span>
                <h3 className="font-serif text-xl font-semibold text-[#292526]">{item.title}</h3>
                <p className="text-sm text-[#292526]/70 line-clamp-2">{item.excerpt}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
