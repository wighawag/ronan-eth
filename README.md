# ronan-eth

Ronan Sandford's personal website, [ronan.eth](https://ronan.eth.limo): a portfolio, the projects (some embedded live in the page) and a blog. A static SvelteKit site built on [template-svelte-tailwind-blog](https://github.com/wighawag/template-svelte-tailwind-blog), which it tracks through the `stem` git remote: [`TEMPLATE-TREE-NODE.md`](https://github.com/wighawag/template-svelte/blob/main/TEMPLATE-TREE-NODE.md) says how it takes an update from it, and [`TEMPLATE-TREE.md`](TEMPLATE-TREE.md) what it inherits.

## Develop

Node.js 24 or later and pnpm 11 (the exact version is `packageManager` in `package.json`; `corepack enable` provides it). [Zellij](https://zellij.dev/) is optional.

```bash
pnpm i
pnpm start          # with Zellij: the dev server and the type checker, each in a pane
pnpm web:dev        # the dev server alone
pnpm verify         # type check, unit tests, static build into web/build
pnpm serve          # serves web/build on port 8080 as an IPFS gateway would
```

The site is at <http://localhost:5173> (vite prints the address). In a fresh clone, run `pnpm exec offshoot tree fetch-stems` once before `pnpm verify`: one of its tests compares this repository with its template, and fails until it has been fetched.

## Where things are

- `web/src/posts/*.md`: the blog's posts (`web/src/lib/blog/source.ts` says what their frontmatter holds).
- `web/src/lib/data/projects.ts`: the projects. One marked as an embed is shown in an iframe, either from where it is hosted or copied into the build by `web/scripts/embed-projects.mjs`, which the build runs last.
- `web/src/routes/`: the home page, `portfolio/`, `projects/`, `blog/`, `links/`.
- `web/src/web-config.json`: the site's name, description, URL, ENS name and colours.

## Deploy

`.github/workflows/ipfs-pin.yml` builds on every push and pull request to `main`, and on a push publishes the build to IPFS through [pinnace](https://github.com/wighawag/pinnace); the name `ronan.eth` resolves to it.

`AGENTS.md` states the code conventions and the tests that hold them.
