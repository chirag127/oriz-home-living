# oriz-home-living

ORIZ home and living category (coming soon), served at `/home/`.

## Local development

Use Node 24 or newer. The shared ORIZ shell and design packages must already be
available from `../oriz-misc/subs/oriz-kit`; see the [umbrella prerequisites](../../okf/commands.md).
Run these commands from `site/` after dependencies have been installed:

```sh
pnpm run dev
pnpm run build
pnpm test
pnpm run preview
```

The static build is written to `site/out/`. The shell highlights Home during a
normal local build without requiring `ORIZ_PATH_PREFIX`; the umbrella may still
set that variable when staging the site. Building or previewing does not deploy.
