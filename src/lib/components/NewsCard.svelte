<script lang="ts">
	// Une actualité : type (nouveauté, sécurité), application, date, titre, texte et lien.
	import { apps } from '$lib/apps';
	import { formatDate, localize, t, type Lang } from '$lib/i18n';
	import { newsAnchor, newsKindPicto, typography, type NewsEntry } from '$lib/news';
	import Picto from './Picto.svelte';

	let { entry, lang, heading = 'h3', anchor = false }: { entry: NewsEntry; lang: Lang; heading?: 'h2' | 'h3'; anchor?: boolean } =
		$props();
	const d = $derived(t(lang));
	const content = $derived({ title: typography(lang, entry.content[lang].title), text: typography(lang, entry.content[lang].text) });
	const app = $derived(entry.app ? apps[entry.app] : undefined);
	const href = $derived(entry.link === 'app' ? (app ? localize(lang, `/${app.slug}/`) : undefined) : entry.link);
	const linkLabel = $derived(
		entry.link === 'app' ? `${d.news.appPage} ${app?.name ?? ''}` : entry.kind === 'announcement' ? d.news.readMore : d.news.releaseNotes
	);
</script>

<article class="card news" id={anchor ? newsAnchor(entry) : undefined}>
	<p class="meta">
		<Picto {...newsKindPicto[entry.kind]} size="sm" />
		<span class="kind">{d.news.kinds[entry.kind]}</span>
		<span aria-hidden="true">·</span>
		<time datetime={entry.date}>{formatDate(lang, entry.date)}</time>
	</p>
	<svelte:element this={heading} class="title">{content.title}</svelte:element>
	<p class="text">{content.text}</p>
	{#if href}<a class="link" {href}>{linkLabel} →</a>{/if}
</article>

<style>
	.news {
		display: flex;
		flex-direction: column;
		gap: 12px;
		padding: clamp(20px, 4vw, 28px);
		scroll-margin-top: 96px;
	}
	.meta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 6px 10px;
		margin: 0;
		font-size: 14px;
		color: var(--subtle);
	}
	.kind {
		font-weight: 600;
		color: var(--muted);
	}
	.title {
		margin: 0;
		font-size: 19px;
		font-weight: 600;
		line-height: 1.35;
		color: var(--ink);
	}
	.text {
		margin: 0;
		flex: 1;
		color: var(--muted);
		line-height: 1.6;
		font-size: 15px;
	}
	.link {
		align-self: flex-start;
		font-weight: 600;
		font-size: 15px;
	}
</style>
