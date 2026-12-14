import { motion } from 'framer-motion';
import ArticleCard, { ArticleMeta } from '../components/news/ArticleCard';
import Breadcrumb from '../components/projects/Breadcrumb';
import { OutlineButton } from '../components/projects/ProjectSections';
import { Container, Reveal, ease, motionTokens } from '../components/ui';
import { findProject } from '../data/projects';
import { readingTime, relatedArticles } from '../data/news';
import { Link } from '../router';

function BackToNews({ className = '' }) {
  return (
    <Link
      to="/news"
      className={`group inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.18em] text-charcoal transition-colors duration-300 hover:text-[#8C7550] ${className}`}
    >
      <svg className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true">
        <path d="M20 12H4M10 6l-6 6 6 6" />
      </svg>
      Back to News
    </Link>
  );
}

// One block of the article body: a subheading, a paragraph or a bulleted list
function BodyBlock({ block }) {
  if (block.heading) {
    return <h2 className="mt-12 text-[20px] font-semibold uppercase tracking-[0.03em] text-charcoal sm:text-[22px]">{block.heading}</h2>;
  }
  if (block.list) {
    return (
      <ul className="mt-6 space-y-3">
        {block.list.map((item) => (
          <li key={item} className="flex gap-4 text-[16px] leading-relaxed text-charcoal/80">
            <span aria-hidden="true" className="mt-[11px] h-px w-4 shrink-0 bg-accent" />
            {item}
          </li>
        ))}
      </ul>
    );
  }
  return <p className="mt-6 font-sans text-[16px] leading-[1.85] text-charcoal/80 sm:text-[17px]">{block.text}</p>;
}

/*
  A single article (/news/<slug>): title, category, date, cover image, the full article, a link
  to the related project (where there is one), related articles and Back to News.
*/
function ArticlePage({ article }) {
  const project = article.project && findProject(article.project);
  const related = relatedArticles(article);
  const rise = (delay) => ({
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease },
  });

  return (
    <div className="font-display">
      <article className="bg-ivory pb-20 pt-12 lg:pb-28 lg:pt-16">
        {/* Article header */}
        <Container>
          <div className="mx-auto max-w-[760px]">
            <motion.div {...rise(0)}>
              <Breadcrumb
                align="left"
                items={[{ label: 'Home', to: '/' }, { label: 'News', to: '/news' }, { label: article.category }]}
              />
            </motion.div>
            <motion.div {...rise(0.06)} className="mt-10">
              <ArticleMeta article={article} />
            </motion.div>
            <motion.h1
              {...rise(0.12)}
              className="mt-5 text-[30px] font-bold leading-[1.15] tracking-[-0.01em] text-charcoal sm:text-[38px] lg:text-[44px]"
            >
              {article.title}
            </motion.h1>
            <motion.p {...rise(0.18)} className="mt-6 text-[17px] leading-relaxed text-charcoal/70 sm:text-[19px]">
              {article.excerpt}
            </motion.p>
            <motion.p {...rise(0.22)} className="mt-6 text-[12px] uppercase tracking-[0.18em] text-taupe">
              By Numair Associates <span aria-hidden="true" className="mx-2 text-accent">/</span> {readingTime(article)} min read
            </motion.p>
          </div>
        </Container>

        {/* Cover image */}
        <Container className="mt-12 lg:mt-14">
          <motion.figure
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.2, ease }}
            className="mx-auto max-w-[1100px] overflow-hidden rounded-xl bg-sand"
          >
            <img src={article.image} alt={article.imageAlt} className="aspect-[16/9] w-full object-cover" />
          </motion.figure>
        </Container>

        {/* Body */}
        <Container>
          <div className="mx-auto mt-6 max-w-[760px] lg:mt-10">
            {article.body.map((block, index) => (
              <BodyBlock key={index} block={block} />
            ))}

            {project && (
              <div className="mt-12 flex flex-col gap-5 rounded-xl border border-line bg-paper p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
                <p className="text-[15px] leading-relaxed text-charcoal/80">
                  See the full project details for <span className="font-semibold text-charcoal">{project.name}</span>.
                </p>
                <OutlineButton to={`/projects/${project.slug}`}>View Project</OutlineButton>
              </div>
            )}

            <div className="mt-14 border-t border-charcoal/15 pt-8">
              <BackToNews />
            </div>
          </div>
        </Container>
      </article>

      {/* Related articles */}
      <section aria-labelledby="related-heading" className="border-t border-line bg-paper py-20 lg:py-24">
        <Container>
          <div className="flex items-end justify-between gap-6 border-b border-charcoal/15 pb-6">
            <h2 id="related-heading" className="heading-section uppercase sm:text-[28px] lg:text-[30px]">
              Related Articles
            </h2>
            <Link
              to="/news"
              className="hidden shrink-0 text-[11px] font-bold uppercase tracking-[0.18em] text-charcoal transition-colors duration-300 hover:text-[#8C7550] sm:inline"
            >
              All Articles
            </Link>
          </div>
          <ul className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item, index) => (
              <Reveal as="li" key={item.slug} delay={index * motionTokens.stagger} y={20}>
                <ArticleCard article={item} />
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>
    </div>
  );
}

export default ArticlePage;
