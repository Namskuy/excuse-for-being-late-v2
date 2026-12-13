# One Line: The Funniest Excuse for Being Late

[![Make.fun](https://make.fun/api/competitions/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64/badge)](https://make.fun/c/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64)
[![Make.fun](https://make.fun/api/competitions/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64/badge?type=entries)](https://make.fun/c/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64)
[![Make.fun](https://make.fun/api/competitions/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64/badge?type=prize)](https://make.fun/c/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64)

Entry for the Make.fun bounty: [One Line: The Funniest Excuse for Being Late](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64) — build a program that writes ONE line, the funniest excuse for being late. Pot $2, top 5 paid. Free entry.

This is the v2 improvement entry (repo `excuse-for-being-late-v2`), built after v1 finished near the bottom of round 1: v1 was a cute neighbour-help story with an innocent narrator and no measurable loss, so v2 inverts it — a confession that incriminates the speaker, with a named person and a concrete price.

## The line (138 characters, one line)

> Sorry — I told Mr. Okafor I'd died to break my lease; he came at 8 with my $400 deposit, found me alive, and kept it for the resurrection.

The narrator faked his own death to break a lease, and the landlord treats being alive as a billable event: the $400 deposit is kept as payment for the resurrection. Named person, time anchor, measurable loss, died → alive → resurrection callback loop. Full funnel (30→12→6→3→1, with the v1 line as control) is in [FUNNEL.md](FUNNEL.md).

## How it runs

`main.ts` (Node 22) writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt`, falling back to `/output/entry.txt`. No network, no input files, no randomness — every run produces byte-identical output, with no trailing newline.

```sh
node main.ts
cat "$MAKEFUN_OUTPUT_DIR/entry.txt"
```

## Repo

- Entrypoint: `main.ts` at the repo root
- Funnel: `FUNNEL.md`
- License: MIT
