import { a as TSS_SERVER_FUNCTION, i as createServerFn } from "./server-CUAret0z.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/github.functions-cS9h80v9.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var CACHE_TTL = 36e5;
var cache = null;
var USER = "Samar0786";
async function gh(path, token) {
	const res = await fetch(`https://api.github.com${path}`, { headers: {
		Accept: "application/vnd.github+json",
		"User-Agent": "portfolio-site",
		...token ? { Authorization: `Bearer ${token}` } : {}
	} });
	if (!res.ok) throw new Error(`GitHub request failed [${res.status}]: ${await res.text()}`);
	return res.json();
}
var getGitHubActivity_createServerFn_handler = createServerRpc({
	id: "c9c21e0a430f1d467922fad4d7bb47a08d8c11c468426a674588891b330c3fdc",
	name: "getGitHubActivity",
	filename: "src/lib/github.functions.ts"
}, (opts) => getGitHubActivity.__executeServer(opts));
var getGitHubActivity = createServerFn({ method: "GET" }).handler(getGitHubActivity_createServerFn_handler, async () => {
	if (cache && Date.now() - cache.at < CACHE_TTL) return cache.data;
	const token = process.env["GITHUB_TOKEN"];
	try {
		const owned = (await gh(`/users/${USER}/repos?sort=pushed&direction=desc&per_page=10`, token)).filter((r) => !r.fork).slice(0, 5);
		const list = (await Promise.all(owned.map(async (repo) => {
			try {
				const c = (await gh(`/repos/${USER}/${repo.name}/commits?per_page=1`, token))[0];
				if (!c) return null;
				return {
					name: repo.name,
					url: c.html_url ?? repo.html_url,
					message: c.commit.message.split("\n")[0] ?? "",
					sha: c.sha.slice(0, 7),
					date: c.commit.author?.date ?? repo.pushed_at
				};
			} catch {
				return null;
			}
		}))).filter((r) => r !== null);
		if (list.length === 0) throw new Error("No commit data available");
		const data = {
			ok: true,
			lastCommitDate: list[0].date,
			repos: list
		};
		cache = {
			at: Date.now(),
			data
		};
		return data;
	} catch (error) {
		console.error("GitHub activity fetch failed:", error);
		return {
			ok: false,
			lastCommitDate: null,
			repos: []
		};
	}
});
//#endregion
export { getGitHubActivity_createServerFn_handler };
