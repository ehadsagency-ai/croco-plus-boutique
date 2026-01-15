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
			__memo(() => import('./nodes/1.js'))
		],
		remotes: {
			
		},
		routes: [
			
		],
		prerendered_routes: new Set(["/","/boutique/","/blog/","/contact/","/produit/1/","/produit/2/","/produit/3/","/produit/4/","/produit/5/","/produit/6/","/produit/7/","/produit/8/","/produit/9/","/produit/10/","/produit/11/","/produit/12/","/article/tendances-polo-ete-2026/","/article/choisir-polo-parfait-homme/","/article/collection-femme-printemps-ete/","/article/mode-enfant-style-confort/","/article/histoire-polo-rene-lacoste/"]),
		matchers: async () => {
			
			return {  };
		},
		server_assets: {}
	}
}
})();
