# God's Remix viewer

Type a God's Remix number, see the moving artwork again, and save it.

God's Remix is a set of 512 animated code artworks released by Remilia in November 2021. The page that drew them, `remilia.market/gods_remix/gen.html`, is gone, so the pieces stopped moving in most places. This viewer runs **the original art code**, recovered from the Internet Archive. It is not a redrawing.

## Use it

Download `index.html` and open it in a browser. That one file is everything, and it works without internet. No wallet, no sign-in.

| Button | What you get |
|---|---|
| Picture | PNG of the moment you see |
| Video | MP4 at 60 frames per second (needs a recent browser; Chrome and Edge are tested) |
| GIF | Smaller, plays anywhere, fewer colours |
| Living copy | One HTML file with the original code inside. It keeps moving forever, offline. The best one to keep |

Balls in a ring or nucleus, and shapes that spin in place, loop perfectly. Most other pieces never repeat exactly, so their video and GIF jump a little at the restart.

## How sure is this?

- **The code:** saved by the Internet Archive on 1 December 2021 and again on 18 June 2023. Both files are in `original/`, unchanged.
- **The seed:** each token's ID on Ethereum is its seed (contract `0x285ea754d9418073cc87994f1de143f918551390`). `data/tokens.json` lists all 512 in mint order.
- **The numbers:** number = place in the mint order. Checked against archived metadata and OpenSea pages for 17 tokens: every number, seed and trait agrees.
- **IDs that start with 0:** 29 tokens. The original links dropped the leading zero, which changes the picture. The archived pages for #13 and #427 prove it, and the viewer does the same.
- **The movement:** a genuine screen recording from June 2024 was compared with the 2023 code at 30 moments across 66 seconds. With one start time for all of them, the ball is about 5 pixels off on average in a 1080-pixel picture, and the mountains are the same.
- **The picture:** at the same moment, the restored #82 (2021 version) matches a genuine collection picture in 99.1% of pixels (within 8 of 255 levels). What is left is mostly along checkerboard edges, plus JPEG noise. Compare the two pictures in `evidence/`.

### Two versions

The site updated the code some time between August 2022 and June 2023. The update has different mountains and slightly different shine.

- **2023** is what the viewer starts with. It is the last version the site showed, and it runs here without any change.
- **2021** is the first version. The collection pictures were made with it, so choose it if you want to match those.

### The one change, in the 2021 version only

The 2021 code raises a negative number to the 16th power. The correct answer is positive, and the genuine pictures show exactly that. Many graphics cards, including the usual Windows setup, return garbage instead: white faces and missing balls. The viewer adds `abs()` so that every card gives the correct answer. Where the untouched file already works, the output is identical, value for value.

### Was it on-chain?

The seed is on-chain, and it decides everything about a piece. The drawing code was on Remilia's website: the token's data pointed there, and the contract holds no visible art code. We did not search every old transaction for a copy.

## Files recovered

| File | Archived | SHA-256 |
|---|---|---|
| `original/gen_2021.html` | 2021-12-01 21:29:48 UTC | `69c0617f6d8a58b5f3bcf63945152ecce53baa1b92f20804f43038bed48adb23` |
| `original/gen_2023.html` | 2023-06-18 07:31:04 UTC | `dfb7ad8c3488d9ea2c5a02c3d597d2ef82159393df612a0b1b3c417f81179a4e` |
| `original/gods_remix.png` | 2021-12-01 21:29:17 UTC | `6ac2e463ea0cef582066cc75cafe2c5eb3715e9915e13b09393bb784f7d04511` |

## Build and test

```
node build.mjs
node test/test.cjs <path to playwright-core>
node test/test.cjs <path to playwright-core> same,looks,exports d3d
```

The second test line uses the Windows graphics path, where the untouched 2021 file breaks.

## Credits and licence

Art and original code: Remilia. The original mint page credits ccccaa, the Milady Maker developer. This viewer is unofficial and not connected to Remilia.

The original page carries the [Viral Public License](https://viralpubliclicense.org), so everything here does too: copy, change and share it freely, as long as copies keep the same licence.

```
⠀  ⠀⣠⠶⠾⠟⠃⠀⠀⠀⠀⠀⠀⠈⠙⠳⣆
    ⣤ ⠁⠀⠀⠀⠀⠀⠀⠀⠀⠀ ⢠ ⣶⣶
⠘⠁ ⢶⢾⣯⣍⡁⠀⠀⠀⠀  ⢰ ⣨⣿⢸⠄
⣠⢾ ⣾⣿⣿⣷⠀⠀⠀⠀     ⢠ ⣿⡿⡎
⠃⢹ ⢿⣿⡟⣹⠀⠀⠀     ⠀⠘ ⣉⣑⠁
  ⠀⠙ ⣤⠔⠋

```
