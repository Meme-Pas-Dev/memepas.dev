// Flux RSS des actualités, un par langue : /fr/news/rss.xml et /en/news/rss.xml.
import { site } from '$lib/config';
import { localize, t, type Lang } from '$lib/i18n';
import { news, newsAnchor, typography } from '$lib/news';
import type { RequestHandler } from './$types';

export const prerender = true;
export const trailingSlash = 'never';

export const entries = () => [{ lang: 'fr' }, { lang: 'en' }];

const escape = (text: string) =>
	text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Midi UTC : la date reste la même quel que soit le fuseau du lecteur.
const rfc822 = (date: string) => new Date(`${date}T12:00:00Z`).toUTCString();

export const GET: RequestHandler = ({ params }) => {
	const lang: Lang = params.lang === 'fr' ? 'fr' : 'en';
	const d = t(lang);
	const page = `${site.url}${localize(lang, '/news/')}`;
	const self = `${site.url}${localize(lang, '/news/rss.xml')}`;

	const items = news
		.map((entry) => {
			const title = typography(lang, entry.content[lang].title);
			const text = typography(lang, entry.content[lang].text);
			const url = `${page}#${newsAnchor(entry)}`;
			return `    <item>
      <title>${escape(title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${rfc822(entry.date)}</pubDate>
      <description>${escape(text)}</description>
    </item>`;
		})
		.join('\n');

	const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escape(d.news.feedTitle)}</title>
    <link>${page}</link>
    <description>${escape(d.meta.newsDescription)}</description>
    <language>${lang === 'fr' ? 'fr-FR' : 'en-GB'}</language>
    <atom:link href="${self}" rel="self" type="application/rss+xml"/>${news.length ? `\n    <lastBuildDate>${rfc822(news[0].date)}</lastBuildDate>` : ''}
${items}
  </channel>
</rss>
`;
	return new Response(body, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
