import { formatDate } from '../../data/news';
import { Link } from '../../router';
import { ArrowIcon } from '../ui';

// Category · date line above an article title
export function ArticleMeta({ article, className = '' }) {
  return (
    <p className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-semibold uppercase tracking-[0.18em] ${className}`}>
      <span className="text-[#8C7550]">{article.category}</span>
      <span aria-hidden="true" className="h-3 w-px bg-line" />
      <time dateTime={article.published} className="font-medium text-taupe">
        {formatDate(article.published)}
      </time>
    </p>
  );
}

const articlePath = (article) => `/news/${article.slug}`;

/*
  Editorial article card: cover image, category and date, title, short description and Read More.
  `featured` lays it out side by side (image left) for the lead story on the News page.
*/
function ArticleCard({ article, featured = false, headingLevel = 'h3' }) {
  const Heading = headingLevel;
  return (
    <article
      className={`group flex h-full flex-col ${featured ? 'gap-8 lg:grid lg:grid-cols-12 lg:items-center lg:gap-12' : 'gap-6'}`}
    >
      <Link
        to={articlePath(article)}
        tabIndex={-1}
        aria-hidden="true"
        className={`block overflow-hidden rounded-xl bg-sand ${featured ? 'aspect-[16/10] lg:col-span-7' : 'aspect-[4/3]'}`}
      >
        <img
          src={article.image}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
        />
      </Link>

      <div className={`flex flex-1 flex-col ${featured ? 'lg:col-span-5' : ''}`}>
        <ArticleMeta article={article} />
        <Heading
          className={`mt-4 font-semibold leading-snug text-charcoal ${
            featured ? 'text-[24px] sm:text-[28px] lg:text-[32px] lg:leading-[1.2]' : 'text-[19px] sm:text-[20px]'
          }`}
        >
          <Link to={articlePath(article)} className="transition-colors duration-300 hover:text-[#8C7550]">
            {article.title}
          </Link>
        </Heading>
        <p className={`mt-4 leading-relaxed text-charcoal/70 ${featured ? 'text-[15px] sm:text-[16px]' : 'text-[14.5px]'}`}>
          {article.excerpt}
        </p>
        <div className={featured ? 'mt-8' : 'mt-auto pt-6'}>
          <Link
            to={articlePath(article)}
            aria-label={`Read more: ${article.title}`}
            className="inline-flex items-center gap-3 border-b border-charcoal/30 pb-1 text-[11px] font-bold uppercase tracking-[0.18em] text-charcoal transition-colors duration-300 hover:border-[#8C7550] hover:text-[#8C7550]"
          >
            Read More
            <ArrowIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default ArticleCard;
