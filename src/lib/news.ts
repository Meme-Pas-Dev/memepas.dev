import type { Lang } from '$lib/i18n';
import type { Picto } from '$lib/icons';

// Actualités : une entrée par version publiée qui change quelque chose pour l'utilisateur
// (nouvelle fonction ou faille corrigée), écrite à partir du journal des versions public,
// et des annonces (nouvelle application, arrivée dans une logithèque…).
// La plus récente en premier ; l'accueil affiche les trois premières.

export type NewsKind = 'feature' | 'security' | 'announcement';

export interface NewsEntry {
	/** Identifiant stable : ancre de la page et identifiant du flux RSS. */
	id: string;
	/** Date de publication de la version, ou de l'annonce (AAAA-MM-JJ). */
	date: string;
	/** Application concernée (clé du catalogue), sauf pour une annonce qui concerne tout le site. */
	app?: string;
	kind: NewsKind;
	/** Lien : la page de l'application ('app', qui demande app), une adresse complète, ou aucun. */
	link?: 'app' | string;
	content: Record<Lang, { title: string; text: string }>;
}

export const newsKindPicto: Record<NewsKind, Picto> = {
	feature: { icon: 'sparkles', tint: 'lilac' },
	security: { icon: 'shield-check', tint: 'mint' },
	announcement: { icon: 'megaphone', tint: 'sand' }
};

export const news: NewsEntry[] = [
	{
		id: 'quayline-1.17.2',
		date: '2026-12-30',
		app: 'quayline',
		kind: 'security',
		link: 'https://github.com/Meme-Pas-Dev/Quayline/releases/tag/v1.17.2',
		content: {
			fr: {
				title: 'Quayline 1.17.2 : nouveau correctif de sécurité pour Linux',
				text: 'Corrige une nouvelle faille dans une bibliothèque D-Bus : un seul message pouvait faire consommer beaucoup de mémoire à Quayline ou empêcher le verrouillage automatique du coffre (mise en veille, verrouillage de la session). Aucune exploitation connue, et le coffre et ses données n’ont jamais été exposés. Mise à jour recommandée pour tous les utilisateurs Linux. Le modèle de sécurité est désormais aussi disponible en anglais.'
			},
			en: {
				title: 'Quayline 1.17.2: another security fix for Linux',
				text: 'Fixes a new flaw in a D-Bus library: a single message could make Quayline use up a lot of memory or prevent the vault from locking automatically (sleep, session lock). No known exploitation, and the vault and its data were never exposed. Recommended update for all Linux users. The security model is now also available in English.'
			}
		}
	},
	{
		id: 'quayline-1.17.1',
		date: '2026-12-27',
		app: 'quayline',
		kind: 'security',
		link: 'https://github.com/Meme-Pas-Dev/Quayline/releases/tag/v1.17.1',
		content: {
			fr: {
				title: 'Quayline 1.17.1 : correctif de sécurité pour Linux',
				text: 'Corrige une faille dans une bibliothèque D-Bus qui pouvait empêcher le verrouillage automatique du coffre (mise en veille, verrouillage de la session). Aucune exploitation connue ; le coffre et ses données n’ont jamais été exposés. Mise à jour recommandée pour tous les utilisateurs Linux.'
			},
			en: {
				title: 'Quayline 1.17.1: security fix for Linux',
				text: 'Fixes a flaw in a D-Bus library that could prevent the vault from locking automatically (sleep, session lock). No known exploitation, and the vault and its data were never exposed. Recommended update for all Linux users.'
			}
		}
	},
	{
		id: 'quayline-1.17.0',
		date: '2026-12-22',
		app: 'quayline',
		kind: 'feature',
		link: 'app',
		content: {
			fr: {
				title: 'Quayline 1.17.0 : SSH post-quantique',
				text: 'Un futur ordinateur quantique pourrait déchiffrer les échanges enregistrés aujourd’hui. Avec un serveur OpenSSH 9.0 ou plus récent, vos sessions SSH et SFTP utilisent désormais automatiquement un échange de clés hybride post-quantique, que vous pouvez exiger dans les réglages. Le Trousseau gère aussi des clés ML-DSA-44 + Ed25519 (OpenSSH 10.6 ou plus récent), et chaque session indique son niveau de protection.'
			},
			en: {
				title: 'Quayline 1.17.0: post-quantum SSH',
				text: 'A future quantum computer could decrypt traffic recorded today. With an OpenSSH 9.0 or later server, your SSH and SFTP sessions now automatically use a hybrid post-quantum key exchange, which you can require in settings. The Keychain also handles ML-DSA-44 + Ed25519 keys (OpenSSH 10.6 or later), and each session shows its level of protection.'
			}
		}
	},
	{
		id: 'quayline-1.16.0',
		date: '2026-12-08',
		app: 'quayline',
		kind: 'feature',
		link: 'app',
		content: {
			fr: {
				title: 'Quayline 1.16.0 : choix du type de clé',
				text: 'À la génération d’une clé SSH, le Trousseau propose désormais plusieurs types. Ed25519 reste le type par défaut et recommandé ; RSA 3072 et ECDSA P-384 servent pour les serveurs ou les politiques de sécurité qui les exigent, ou qui écartent les courbes de 256 bits.'
			},
			en: {
				title: 'Quayline 1.16.0: choice of key type',
				text: 'When generating an SSH key, the Keychain now offers several types. Ed25519 remains the default and recommended type; RSA 3072 and ECDSA P-384 are there for servers or security policies that require them, or that rule out 256-bit curves.'
			}
		}
	},
	{
		id: 'quayline-1.15.0',
		date: '2026-11-14',
		app: 'quayline',
		kind: 'feature',
		link: 'app',
		content: {
			fr: {
				title: 'Quayline 1.15.0 : un explorateur de fichiers plus pratique',
				text: 'L’explorateur de fichiers permet de sélectionner plusieurs lignes d’un glissement de souris, de déplacer des éléments dans un sous-dossier (en les glissant dessus ou par « Déplacer vers… ») et de modifier les permissions de plusieurs éléments en une fois. Une connexion perdue est désormais signalée, avec une proposition de reconnexion. L’éditeur intégré gagne une option de retour à la ligne.'
			},
			en: {
				title: 'Quayline 1.15.0: a handier file explorer',
				text: 'The file explorer lets you select several rows with a mouse drag, move items into a subfolder (by dragging them onto it or with “Move to…”) and change the permissions of several items at once. A lost connection is now reported, with an offer to reconnect. The built-in editor gains a line-wrap option.'
			}
		}
	}
];

/** Nombre d'actualités affichées sur l'accueil. */
export const homeNewsCount = 3;

/** Espaces insécables du français (avant « : ; ! ? », dans les guillemets) : jamais de signe seul en début de ligne. */
export function typography(lang: Lang, text: string): string {
	if (lang !== 'fr') return text;
	return text.replace(/ ([:;!?»])/g, '\u202f$1').replace(/« /g, '«\u202f');
}

/** Ancre d'une actualité sur la page des actualités (sans point, pour rester une ancre simple). */
export function newsAnchor(entry: NewsEntry): string {
	return entry.id.replace(/\./g, '-');
}
