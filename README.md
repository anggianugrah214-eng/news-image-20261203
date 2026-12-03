# The World in One Day — 3 December 2026

[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/anggianugrah214-eng/news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/anggianugrah214-eng/news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)

`entry.png` is a 1024×1024 news-collage front page for a single day —
Thursday 3 December 2026: a red masthead banner with the date, a hand-drawn
globe with stylised continents, orbit ring and location pins, four headline
panels (Ukraine, Beijing, Washington, West Bank), and a bottom ticker band
with the day's other big stories.

The stories are the day's real reported news: Russian strikes kill at least
24 across Ukraine and damage the German embassy in Kyiv as NATO allies split
over shooting down missiles; Kim Jong Un meets Xi Jinping in Beijing on his
first state visit to China; Nvidia's chief and top lawyer are grilled in
Congress over AI chips reaching China; Israel demolishes six West Bank
settler outposts; plus Riyadh, Trump's $1.5tn military budget bid, the
Epstein files bill, the Mauritania boat sinking, and Germany's €6.7bn space
defence package.

## Build

    python3 draw_image.py   # regenerates entry.png (Pillow only, build time)
    node main.ts            # copies entry.png to /output/entry.png (or $MAKEFUN_OUTPUT_DIR)

`main.ts` is a short standard-library-only launcher that copies the committed
image — the image is rendered programmatically at build time by
`draw_image.py`, never embedded as data in the program.
