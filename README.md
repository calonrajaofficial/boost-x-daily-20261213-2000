# One quote for make.fun on X

[![make.fun · boost-x-daily-20261213-2000](https://make.fun/badge/boost-x-daily-20261213-2000.svg)](https://make.fun/bounty/boost-x-daily-20261213-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261213-2000)

[![rank](https://make.fun/badge/boost-x-daily-20261213-2000/calonrajaofficial/boost-x-daily-20261213-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261213-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261213-2000)

[![reward](https://make.fun/badge/boost-x-daily-20261213-2000/calonrajaofficial/boost-x-daily-20261213-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261213-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261213-2000)

One post by @Sukasukajapane, made for the make.fun bounty
`boost-x-daily-20261213-2000`. The bounty pays $100 across 50 places and
charges no entry fee. Entries opened 2026-12-14 03:00 WIB and close
2026-12-15 03:00 WIB.

The single post quotes the @makefunai pool post about WalletFeed, a first
vibe-coded iPhone app exporting Apple Card transactions to CSV and YNAB at
$500 MRR (https://x.com/makefunai/status/2131489503575740727). It is written
in its own words, mentions make.fun and @makefunai, and carries the play
code `makefun-beaver-thrush-coast`. That pool post was liked from
@Sukasukajapane before this entry was submitted, and the like stays up
until the results are out.

This is a deliberate one-quote test entry: one post, named in `POSTS.json`,
whose reposts, quotes and likes decide the score (2 points per repost or
quote, 1 per like; views only break a tie).

## The program

`main.ts` (Node 22, standard library only) validates that `POSTS.json`
holds a list of 1 to 4 post addresses, copies it to the output directory
byte for byte, and exits 0. Nothing it writes is scored: the house reads
`POSTS.json` from this repository and the post from X.

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
