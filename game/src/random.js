// Mulberry32: every sky, surface mark and asteroid repeats from the URL seed.
export function random(seed) {let a=seed>>>0;return ()=>{a+=0x6D2B79F5;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296;};}
export function seedFrom(search){const n=Number(new URLSearchParams(search).get('seed')??20261204);return Number.isFinite(n)?n>>>0:20261204;}
