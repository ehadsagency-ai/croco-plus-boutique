export const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	appDir: "_app",
	appPath: "_app",
	assets: new Set(["images/1KeJrZnoP76W.jpg","images/2vmveBHxhUYo.jpg","images/4ngD8Yyptnyo.jpg","images/50rRB5vShaGL.webp","images/7cm191NzGPL2.jpg","images/8wLC9w5A1Jc4.jpg","images/EtcfXrS7ZrMF.jpg","images/NtPRHm0dXPTa.jpg","images/QfsZ7xZyQWob.jpg","images/UCWqaPQRrC1w.jpeg","images/X6yK0BjUVkKp.jpeg","images/XBQsYUAvFsgQ.jpg","images/ePZp9dy8CVU1.jpg","images/hLuKSjZ53b21.png","images/iUSyTmGjlibt.jpg","images/ksTrtKA78eBg.jpg","robots.txt"]),
	mimeTypes: {".jpg":"image/jpeg",".webp":"image/webp",".jpeg":"image/jpeg",".png":"image/png",".txt":"text/plain"},
	_: {
		client: {start:"_app/immutable/entry/start.OuTQmIgJ.js",app:"_app/immutable/entry/app.BpoYNmaZ.js",imports:["_app/immutable/entry/start.OuTQmIgJ.js","_app/immutable/chunks/BI45Dcvy.js","_app/immutable/chunks/BAt1WhHS.js","_app/immutable/chunks/Cu1FCCTr.js","_app/immutable/entry/app.BpoYNmaZ.js","_app/immutable/chunks/BAt1WhHS.js","_app/immutable/chunks/MJDNqKvq.js","_app/immutable/chunks/Cu1FCCTr.js","_app/immutable/chunks/b7MD3cSv.js","_app/immutable/chunks/BpbugHou.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
		nodes: [
			__memo(() => import('./nodes/0.js')),
			__memo(() => import('./nodes/1.js')),
			__memo(() => import('./nodes/2.js')),
			__memo(() => import('./nodes/3.js')),
			__memo(() => import('./nodes/4.js')),
			__memo(() => import('./nodes/5.js')),
			__memo(() => import('./nodes/6.js')),
			__memo(() => import('./nodes/7.js'))
		],
		remotes: {
			
		},
		routes: [
			{
				id: "/",
				pattern: /^\/$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 2 },
				endpoint: null
			},
			{
				id: "/article/[slug]",
				pattern: /^\/article\/([^/]+?)\/?$/,
				params: [{"name":"slug","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,], errors: [1,], leaf: 3 },
				endpoint: null
			},
			{
				id: "/blog",
				pattern: /^\/blog\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 4 },
				endpoint: null
			},
			{
				id: "/boutique",
				pattern: /^\/boutique\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 5 },
				endpoint: null
			},
			{
				id: "/contact",
				pattern: /^\/contact\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 6 },
				endpoint: null
			},
			{
				id: "/produit/[id]",
				pattern: /^\/produit\/([^/]+?)\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,], errors: [1,], leaf: 7 },
				endpoint: null
			}
		],
		prerendered_routes: new Set([]),
		matchers: async () => {
			
			return {  };
		},
		server_assets: {}
	}
}
})();
