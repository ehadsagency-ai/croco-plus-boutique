import * as universal from '../entries/pages/_layout.ts.js';

export const index = 0;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/_layout.svelte.js')).default;
export { universal };
export const universal_id = "src/routes/+layout.ts";
export const imports = ["_app/immutable/nodes/0.BryzpsmN.js","_app/immutable/chunks/MJDNqKvq.js","_app/immutable/chunks/BAt1WhHS.js","_app/immutable/chunks/b7MD3cSv.js","_app/immutable/chunks/DbjCd824.js","_app/immutable/chunks/BmC7FcB0.js","_app/immutable/chunks/BpbugHou.js","_app/immutable/chunks/Cu1FCCTr.js","_app/immutable/chunks/BfVPfOiQ.js","_app/immutable/chunks/BI45Dcvy.js","_app/immutable/chunks/DnJDCf8h.js"];
export const stylesheets = ["_app/immutable/assets/0.CLROv8Ip.css"];
export const fonts = [];
