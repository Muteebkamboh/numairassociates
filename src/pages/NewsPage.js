import { useState } from 'react';
import ArticleCard from '../components/news/ArticleCard';
import ProjectImage from '../components/projects/ProjectImage';
import { PageBanner } from '../components/projects/ProjectSections';
import { Container, Eyebrow, Reveal, motionTokens } from '../components/ui';
import { articles, newsBanner, newsCategories, newsEmblem } from '../data/news';

const ALL = 'All Articles';

/*
  News & Insights (/news): an overview beside the News image (laid out like a project page's
  Project Overview), then an editorial, magazine-style listing: a lead story laid out side by
  side, then the other articles in a three-column grid, with category filters.
  Articles: src/data/news.js.
*/
function NewsPage() {
  const [category, setCategory] = useState(ALL);
  const shown = category === ALL ? articles : articles.filter((article) => article.category === category);
  const [lead, ...rest] = shown;

  return (
    <div className="font-display">
      <PageBanner
        image={newsBanner}
        title="Real Estate News & Insights"
        subtitle="Stay informed about property developments, market trends and investment opportunities."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'News' }]}
      />

      {/* Overview: the introduction beside the News image (logo artwork, shown whole on white) */}
      <section aria-labelledby="news-overview-heading" className="bg-paper py-20 lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <Reveal y={16}>
              <div className="flex items-center gap-4">
                <span className="h-px w-10 bg-accent" aria-hidden="true" />
                <Eyebrow className="font-semibold text-[#8C7550]">News & Insights</Eyebrow>
              </div>
            </Reveal>
            <Reveal delay={motionTokens.stagger}>
              <h2 id="news-overview-heading" className="heading-section mt-6 uppercase sm:text-[32px] lg:text-[36px]">
                Insights to Guide Your Property Decisions
              </h2>
            </Reveal>
            <Reveal delay={motionTokens.stagger * 2}>
              <p className="mt-6 text-[15px] leading-[1.85] text-charcoal/70 sm:text-[16px]">
                Our articles explain the projects we feature, the questions worth asking before you
                buy, and the factors that shape real estate decisions in Pakistan.
              </p>
            </Reveal>
            <Reveal delay={motionTokens.stagger * 3}>
              <p className="mt-6 text-[15px] leading-[1.85] text-charcoal/70 sm:text-[16px]">
                They are written as evergreen guides rather than breaking news. For the latest
                prices, availability and project information, speak with our team.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="lg:pl-4">
            <ProjectImage
              src={newsEmblem.src}
              alt={newsEmblem.alt}
              fit="contain"
              className="aspect-[16/11] rounded-xl border border-charcoal/10 shadow-[0_30px_60px_-40px_rgba(36,35,33,0.45)]"
            />
          </Reveal>
        </Container>
      </section>

      <section aria-labelledby="news-heading" className="bg-ivory py-20 lg:py-28">
        <Container>
          {/* Masthead: title on the left, category filters on the right */}
          <div className="flex flex-col gap-8 border-b border-charcoal/15 pb-8 xl:flex-row xl:items-end xl:justify-between">
            <div className="shrink-0">
              <Reveal y={16}>
                <div className="flex items-center gap-4">
                  <span className="h-px w-10 bg-accent" aria-hidden="true" />
                  <Eyebrow className="font-semibold text-[#8C7550]">The Numair Journal</Eyebrow>
                </div>
              </Reveal>
              <Reveal delay={motionTokens.stagger}>
                <h2 id="news-heading" className="heading-section mt-6 uppercase sm:text-[32px] lg:text-[36px]">
                  Latest Articles
                </h2>
              </Reveal>
            </div>

            <Reveal delay={motionTokens.stagger * 2}>
              <div role="group" aria-label="Filter articles by category" className="flex flex-wrap gap-2 xl:justify-end">
                {[ALL, ...newsCategories].map((name) => {
                  const active = name === category;
                  return (
                    <button
                      key={name}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setCategory(name)}
                      className={`rounded-full border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 ${
                        active
                          ? 'border-charcoal bg-charcoal text-ivory'
                          : 'border-charcoal/20 text-charcoal/70 hover:border-charcoal hover:text-charcoal'
                      }`}
                    >
                      {name}
                    </button>
                  );
                })}
              </div>
            </Reveal>
          </div>

          {/* key restarts the entrance when the filter changes */}
          <div key={category}>
            {lead && (
              <Reveal y={20} className="mt-12 lg:mt-16">
                <ArticleCard article={lead} featured />
              </Reveal>
            )}

            {rest.length > 0 && (
              <ul className="mt-16 grid gap-x-8 gap-y-14 border-t border-charcoal/15 pt-14 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:pt-16">
                {rest.map((article, index) => (
                  <Reveal as="li" key={article.slug} delay={(index % 3) * motionTokens.stagger} y={20}>
                    <ArticleCard article={article} />
                  </Reveal>
                ))}
              </ul>
            )}
          </div>
        </Container>
      </section>
    </div>
  );
}

export default NewsPage;
