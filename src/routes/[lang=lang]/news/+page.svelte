<script lang="ts">
	import Rss from '@lucide/svelte/icons/rss';
	import { site } from '$lib/config';
	import { localize, t } from '$lib/i18n';
	import { news } from '$lib/news';
	import NewsCard from '$lib/components/NewsCard.svelte';
	import Seo from '$lib/components/Seo.svelte';

	let { data } = $props();
	const lang = $derived(data.lang);
	const d = $derived(t(lang));
	const feed = $derived(localize(lang, '/news/rss.xml'));
</script>

<Seo title="{d.meta.newsTitle} — Meme-Pas-Dev" description={d.meta.newsDescription} {lang} />
<svelte:head>
	<link rel="alternate" type="application/rss+xml" title={d.news.feedTitle} href="{site.url}{feed}" />
</svelte:head>

<div class="container page">
	<div class="head">
		<h1>{d.news.title}</h1>
		<p class="lead">{d.news.intro}</p>
		<a class="feed" href={feed}><Rss size={16} strokeWidth={1.8} aria-hidden="true" />{d.news.feed}</a>
	</div>

	<div class="list">
		{#each news as entry (entry.id)}
			<NewsCard {entry} {lang} heading="h2" anchor />
		{/each}
	</div>
</div>

<style>
	.page {
		padding-block: clamp(48px, 8vw, 72px) clamp(80px, 10vw, 120px);
	}
	.head,
	.list {
		max-width: 760px;
	}
	.head {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 16px;
		margin-bottom: 40px;
	}
	h1 {
		margin: 0;
		font-family: var(--font-display);
		font-weight: 700;
		font-size: clamp(2.4rem, 4.5vw, 3.6rem);
		line-height: 1.05;
		letter-spacing: -0.03em;
	}
	.lead {
		margin: 0;
	}
	.feed {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		min-height: 44px;
		font-weight: 600;
		font-size: 15px;
	}
	.list {
		display: flex;
		flex-direction: column;
		gap: 20px;
	}
</style>
