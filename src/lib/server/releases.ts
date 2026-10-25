import type { AppDefinition } from '$lib/apps';
import type { ResolvedFile, ResolvedRelease } from '$lib/apps/types';

// Les versions sont lues dans l'API GitHub au moment de la construction du site,
// jamais depuis le navigateur des visiteurs.

interface GitHubAsset {
	name: string;
	size: number;
	browser_download_url: string;
}

interface GitHubRelease {
	tag_name: string;
	published_at: string | null;
	html_url: string;
	draft: boolean;
	prerelease: boolean;
	assets: GitHubAsset[];
}

/** Dernière release, et noms des fichiers joints aux releases récentes (elle comprise). */
interface Releases {
	latest: GitHubRelease;
	knownAssets: string[];
}

// Nombre de releases récentes consultées pour savoir si un fichier a déjà été publié.
const RECENT_RELEASES = 10;

const cache = new Map<string, Promise<Releases | null>>();

async function fetchReleases(repo: string): Promise<Releases | null> {
	const headers: Record<string, string> = {
		Accept: 'application/vnd.github+json',
		'X-GitHub-Api-Version': '2022-11-28',
		'User-Agent': 'memepas.dev-build'
	};
	// Jeton facultatif, fourni automatiquement par GitHub Actions, pour éviter la limite d'appels.
	const token = process.env.GITHUB_TOKEN;
	if (token) headers.Authorization = `Bearer ${token}`;

	try {
		const response = await fetch(
			`https://api.github.com/repos/${repo}/releases?per_page=${RECENT_RELEASES}`,
			{ headers }
		);
		if (!response.ok) {
			console.warn(`[releases] ${repo} : réponse ${response.status}, liens génériques utilisés.`);
			return null;
		}
		// Comme /releases/latest : ni brouillon ni préversion, la plus récente en premier.
		const releases = ((await response.json()) as GitHubRelease[]).filter((r) => !r.draft && !r.prerelease);
		if (releases.length === 0) {
			console.warn(`[releases] ${repo} : aucune release publiée, liens génériques utilisés.`);
			return null;
		}
		return { latest: releases[0], knownAssets: releases.flatMap((r) => r.assets.map((a) => a.name)) };
	} catch (error) {
		console.warn(`[releases] ${repo} : ${String(error)}, liens génériques utilisés.`);
		return null;
	}
}

function getReleases(repo: string): Promise<Releases | null> {
	let pending = cache.get(repo);
	if (!pending) {
		pending = fetchReleases(repo);
		cache.set(repo, pending);
	}
	return pending;
}

export async function resolveRelease(app: AppDefinition): Promise<ResolvedRelease> {
	const base = `https://github.com/${app.repo}/releases`;
	const releases = await getReleases(app.repo);
	const release = releases?.latest ?? null;

	// Sans release lisible : liens vers la dernière release, qui restent valables.
	const latestDownload = (name: string) => `${base}/latest/download/${name}`;

	const files = app.files.map((spec): ResolvedFile => {
		const asset = release?.assets.find((a) => spec.pattern.test(a.name));
		const checksums = spec.checksums.map((name) => {
			const sum = release?.assets.find((a) => a.name === name);
			return { name, url: sum ? sum.browser_download_url : latestDownload(name) };
		});
		if (asset) {
			return {
				id: spec.id,
				platform: spec.platform,
				name: asset.name,
				url: asset.browser_download_url,
				size: asset.size,
				checksums,
				available: true
			};
		}
		const stableName = !/X\.Y\.Z/.test(spec.example);
		// Fichier absent de la dernière release : s'il figure dans une release récente, elle
		// est en cours de constitution (les fichiers sont joints au fil des compilations) et
		// le lien mène à sa page ; sinon, il n'a jamais été publié (« Bientôt disponible »).
		// Releases illisibles : on suppose qu'il existe (liens vers la dernière release).
		const published = releases === null || releases.knownAssets.some((name) => spec.pattern.test(name));
		if (release && published) {
			console.warn(`[releases] ${app.repo} : ${spec.id} absent de ${release.tag_name}, lien vers la release.`);
		}
		return {
			id: spec.id,
			platform: spec.platform,
			name: spec.example,
			url: stableName ? latestDownload(spec.example) : (release?.html_url ?? `${base}/latest`),
			size: null,
			checksums,
			available: published
		};
	});

	return {
		version: release ? release.tag_name.replace(/^v/, '') : null,
		date: release?.published_at ?? null,
		notesUrl: release?.html_url ?? `${base}/latest`,
		allUrl: base,
		files
	};
}
