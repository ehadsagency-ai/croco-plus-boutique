
// this file is generated — do not edit it


declare module "svelte/elements" {
	export interface HTMLAttributes<T> {
		'data-sveltekit-keepfocus'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-noscroll'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-preload-code'?:
			| true
			| ''
			| 'eager'
			| 'viewport'
			| 'hover'
			| 'tap'
			| 'off'
			| undefined
			| null;
		'data-sveltekit-preload-data'?: true | '' | 'hover' | 'tap' | 'off' | undefined | null;
		'data-sveltekit-reload'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-replacestate'?: true | '' | 'off' | undefined | null;
	}
}

export {};


declare module "$app/types" {
	export interface AppTypes {
		RouteId(): "/" | "/article" | "/article/[slug]" | "/blog" | "/boutique" | "/contact" | "/produit" | "/produit/[id]";
		RouteParams(): {
			"/article/[slug]": { slug: string };
			"/produit/[id]": { id: string }
		};
		LayoutParams(): {
			"/": { slug?: string; id?: string };
			"/article": { slug?: string };
			"/article/[slug]": { slug: string };
			"/blog": Record<string, never>;
			"/boutique": Record<string, never>;
			"/contact": Record<string, never>;
			"/produit": { id?: string };
			"/produit/[id]": { id: string }
		};
		Pathname(): "/" | "/article" | "/article/" | `/article/${string}` & {} | `/article/${string}/` & {} | "/blog" | "/blog/" | "/boutique" | "/boutique/" | "/contact" | "/contact/" | "/produit" | "/produit/" | `/produit/${string}` & {} | `/produit/${string}/` & {};
		ResolvedPathname(): `${"" | `/${string}`}${ReturnType<AppTypes['Pathname']>}`;
		Asset(): "/images/1KeJrZnoP76W.jpg" | "/images/2vmveBHxhUYo.jpg" | "/images/4ngD8Yyptnyo.jpg" | "/images/50rRB5vShaGL.webp" | "/images/7cm191NzGPL2.jpg" | "/images/8wLC9w5A1Jc4.jpg" | "/images/EtcfXrS7ZrMF.jpg" | "/images/NtPRHm0dXPTa.jpg" | "/images/QfsZ7xZyQWob.jpg" | "/images/UCWqaPQRrC1w.jpeg" | "/images/X6yK0BjUVkKp.jpeg" | "/images/XBQsYUAvFsgQ.jpg" | "/images/ePZp9dy8CVU1.jpg" | "/images/hLuKSjZ53b21.png" | "/images/iUSyTmGjlibt.jpg" | "/images/ksTrtKA78eBg.jpg" | "/robots.txt" | string & {};
	}
}