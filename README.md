# Proof timing on main

Written by CI after every push to `main` (`scripts/proof-timing-history.mjs` on `main`), from headless Chrome on each CI runner. Runner numbers compare commits, not laptops: up to about 30 % between two commits can be the runner. The data is in `history/`, a line per commit.

## Linux x64, AMD EPYC 9V45 96-Core Processor, 16 GiB, 4 threads, Chrome 158

**Before:** [`7a3f148`](https://github.com/Tejanadh/ciphra/commit/7a3f1486a3e601f3c6b8b2b7210f4227edad8868) of 2026-11-28. **After:** [`6ec3d99`](https://github.com/Tejanadh/ciphra/commit/6ec3d99a5c1a8030bc3bf9c30b530dc70acb943b) of 2026-11-29.

| by scenario | | 1 → 2 | 2 → 2 | 4 → 2 | 8 → 2 | 16 → 2 | 24 → 2 | merge 24 → 1 |
|---|---|---|---|---|---|---|---|---|
| first run, including download | before | 5.12 s (download: 0.66 s, 6.5 MiB) | 9.41 s (download: 0.34 s, 11.6 MiB) | 14.69 s (download: 0.57 s, 21.6 MiB) | 27.77 s (download: 0.91 s, 41.9 MiB) | 53.88 s (download: 1.62 s, 84.2 MiB) | 85.69 s (download: 2.92 s, 138.6 MiB) | 82.56 s (download: 2.29 s, 133.1 MiB) |
| | after | 3.67 s (download: 0.52 s, 6.5 MiB) (-28 %) | 6.16 s (download: 0.32 s, 11.6 MiB) (-35 %) | 9.60 s (download: 0.51 s, 21.6 MiB) (-35 %) | 18.13 s (download: 0.85 s, 41.9 MiB) (-35 %) | 35.56 s (download: 1.49 s, 84.2 MiB) (-34 %) | 67.92 s (download: 12.61 s, 138.6 MiB) (-21 %) | 65.47 s (download: 12.53 s, 133.1 MiB) (-21 %) |
| warm | before | 0.70 s | 1.43 s | 2.13 s | 3.72 s | 6.94 s | 11.64 s | 11.29 s |
| | after | 0.72 s | 0.95 s (-33 %) | 1.66 s (-22 %) | 3.08 s (-17 %) | 5.64 s (-19 %) | 9.57 s (-18 %) | 9.21 s (-18 %) |
| first run after restart | before | 0.83 s | 1.37 s | 2.31 s | 4.13 s | 7.70 s | 12.49 s | 12.20 s |
| | after | 0.81 s | 1.07 s (-22 %) | 1.95 s (-16 %) | 3.33 s (-19 %) | 6.09 s (-21 %) | 10.33 s (-17 %) | 10.01 s (-18 %) |
| repeated after restart | before | 0.74 s | 1.20 s | 2.10 s | 3.74 s | 7.01 s | 11.38 s | 11.18 s |
| | after | 0.70 s | 0.95 s (-20 %) | 1.71 s (-18 %) | 3.02 s (-19 %) | 5.67 s (-19 %) | 9.37 s (-18 %) | 9.16 s (-18 %) |

| by stage | | 1 → 2 | 2 → 2 | 4 → 2 | 8 → 2 | 16 → 2 | 24 → 2 | merge 24 → 1 |
|---|---|---|---|---|---|---|---|---|
| key load | before | 0.03 s | 0.05 s | 0.10 s | 0.17 s | 0.34 s | 0.54 s | 0.53 s |
| | after | 0.04 s | 0.05 s | 0.08 s | 0.15 s | 0.29 s (-15 %) | 0.50 s | 0.46 s (-13 %) |
| witness | before | 0.00 s | 0.00 s | 0.00 s | 0.00 s | 0.00 s | 0.00 s | 0.00 s |
| | after | 0.00 s | 0.00 s | 0.00 s | 0.00 s | 0.00 s | 0.00 s | 0.00 s |
| prove | before | 0.67 s | 1.27 s | 2.06 s | 3.69 s | 6.98 s | 11.39 s | 11.21 s |
| | after | 0.67 s | 0.92 s (-28 %) | 1.63 s (-21 %) | 3.00 s (-19 %) | 5.62 s (-20 %) | 9.44 s (-17 %) | 9.14 s (-18 %) |

### Proof, last 12 commits

| commit | date | 1 → 2 | 2 → 2 | 4 → 2 | 8 → 2 | 16 → 2 | 24 → 2 | merge 24 → 1 |
|---|---|---|---|---|---|---|---|---|
| [`6ec3d99`](https://github.com/Tejanadh/ciphra/commit/6ec3d99a5c1a8030bc3bf9c30b530dc70acb943b) | 2026-11-29 | 0.67 s | 0.92 s | 1.63 s | 3.00 s | 5.62 s | 9.44 s | 9.14 s |
| [`7a3f148`](https://github.com/Tejanadh/ciphra/commit/7a3f1486a3e601f3c6b8b2b7210f4227edad8868) | 2026-11-28 | 0.67 s | 1.27 s | 2.06 s | 3.69 s | 6.98 s | 11.39 s | 11.21 s |
| [`c2d6c5f`](https://github.com/Tejanadh/ciphra/commit/c2d6c5f5ab6f421be5b1117d6d92ab13a4ac9dbd) | 2026-11-28 | 1.06 s | 1.53 s | 2.77 s | 4.80 s | 9.04 s | 14.65 s | 14.26 s |
| [`26b47a7`](https://github.com/Tejanadh/ciphra/commit/26b47a74f0c30b0d41ea006a3045f299ea8a918d) | 2026-11-27 | 0.90 s | 1.50 s | 2.79 s | 4.86 s | 9.06 s | 14.89 s | 14.51 s |
| [`f48f358`](https://github.com/Tejanadh/ciphra/commit/f48f358fd33e942784042ab2fa0f483de7edbe62) | 2026-11-27 | 0.69 s | 1.41 s | 2.13 s | 3.82 s | 7.20 s | 11.65 s | 11.30 s |
| [`0096072`](https://github.com/Tejanadh/ciphra/commit/0096072d346fecadbc8808b64b20648dc83d87f1) | 2026-11-27 | 0.94 s | 1.57 s | 2.83 s | 4.92 s | 9.52 s | 15.34 s | 14.84 s |
| [`25204cd`](https://github.com/Tejanadh/ciphra/commit/25204cd88acad8b72976b47b51eb0a9d5a926fa9) | 2026-11-27 | 0.68 s | 1.34 s | 2.08 s | 3.70 s | 7.03 s | 11.47 s | 11.13 s |
| [`751f890`](https://github.com/Tejanadh/ciphra/commit/751f89022a136086dd4c7da83ac8fc738d913d7c) | 2026-11-24 | 0.72 s | 1.42 s | 2.12 s | 3.80 s | 7.13 s | 11.58 s | 11.31 s |
| [`ade42ae`](https://github.com/Tejanadh/ciphra/commit/ade42aec600f8853ca49241452f2ec4642114036) | 2026-11-24 | 1.10 s | 1.45 s | 2.67 s | 4.61 s | 8.79 s | 14.25 s | 13.86 s |
| [`ad976a6`](https://github.com/Tejanadh/ciphra/commit/ad976a6174c6aed25981f4467898ef4f295a914c) | 2026-11-24 | 0.73 s | 1.19 s | 2.08 s | 3.73 s | 7.01 s | 11.49 s | 11.23 s |
| [`7a9f36d`](https://github.com/Tejanadh/ciphra/commit/7a9f36d68f557f9d701577049f1a2e15a5481239) | 2026-11-24 | 0.69 s | 1.24 s | 2.10 s | 3.77 s | 7.16 s | 11.86 s | 11.36 s |
| [`a1d0355`](https://github.com/Tejanadh/ciphra/commit/a1d03555e6efd27eae68e9d6a1c8365cb1a9f382) | 2026-11-23 | 1.40 s | 2.44 s | 4.31 s | 7.74 s | 14.40 s | 23.40 s | 22.99 s |

### First run after a restart, last 12 commits

| commit | date | 1 → 2 | 2 → 2 | 4 → 2 | 8 → 2 | 16 → 2 | 24 → 2 | merge 24 → 1 |
|---|---|---|---|---|---|---|---|---|
| [`6ec3d99`](https://github.com/Tejanadh/ciphra/commit/6ec3d99a5c1a8030bc3bf9c30b530dc70acb943b) | 2026-11-29 | 0.81 s | 1.07 s | 1.95 s | 3.33 s | 6.09 s | 10.33 s | 10.01 s |
| [`7a3f148`](https://github.com/Tejanadh/ciphra/commit/7a3f1486a3e601f3c6b8b2b7210f4227edad8868) | 2026-11-28 | 0.83 s | 1.37 s | 2.31 s | 4.13 s | 7.70 s | 12.49 s | 12.20 s |
| [`c2d6c5f`](https://github.com/Tejanadh/ciphra/commit/c2d6c5f5ab6f421be5b1117d6d92ab13a4ac9dbd) | 2026-11-28 | 1.42 s | 1.76 s | 3.04 s | 5.32 s | 9.84 s | 15.93 s | 15.47 s |
| [`26b47a7`](https://github.com/Tejanadh/ciphra/commit/26b47a74f0c30b0d41ea006a3045f299ea8a918d) | 2026-11-27 | 1.14 s | 1.73 s | 3.14 s | 5.41 s | 9.86 s | 16.27 s | 16.03 s |
| [`f48f358`](https://github.com/Tejanadh/ciphra/commit/f48f358fd33e942784042ab2fa0f483de7edbe62) | 2026-11-27 | 0.82 s | 1.68 s | 2.38 s | 4.24 s | 7.85 s | 12.54 s | 12.15 s |
| [`0096072`](https://github.com/Tejanadh/ciphra/commit/0096072d346fecadbc8808b64b20648dc83d87f1) | 2026-11-27 | 1.13 s | 1.79 s | 3.19 s | 5.49 s | 10.39 s | 16.66 s | 16.04 s |
| [`25204cd`](https://github.com/Tejanadh/ciphra/commit/25204cd88acad8b72976b47b51eb0a9d5a926fa9) | 2026-11-27 | 1.04 s | 1.36 s | 2.34 s | 4.15 s | 7.67 s | 12.53 s | 12.05 s |
| [`751f890`](https://github.com/Tejanadh/ciphra/commit/751f89022a136086dd4c7da83ac8fc738d913d7c) | 2026-11-24 | 0.85 s | 1.71 s | 2.36 s | 4.19 s | 7.78 s | 12.56 s | 12.23 s |
| [`ade42ae`](https://github.com/Tejanadh/ciphra/commit/ade42aec600f8853ca49241452f2ec4642114036) | 2026-11-24 | 1.21 s | 1.67 s | 3.02 s | 5.21 s | 9.66 s | 15.52 s | 15.11 s |
| [`ad976a6`](https://github.com/Tejanadh/ciphra/commit/ad976a6174c6aed25981f4467898ef4f295a914c) | 2026-11-24 | 0.95 s | 1.34 s | 2.32 s | 4.06 s | 7.62 s | 12.40 s | 12.18 s |
| [`7a9f36d`](https://github.com/Tejanadh/ciphra/commit/7a9f36d68f557f9d701577049f1a2e15a5481239) | 2026-11-24 | 0.89 s | 1.42 s | 2.35 s | 4.20 s | 7.86 s | 12.89 s | 12.43 s |
| [`a1d0355`](https://github.com/Tejanadh/ciphra/commit/a1d03555e6efd27eae68e9d6a1c8365cb1a9f382) | 2026-11-23 | 1.58 s | 2.58 s | 4.82 s | 8.23 s | 15.19 s | 24.56 s | 24.20 s |

## macOS arm64, Apple M1 (Virtual), 7 GiB, 3 threads, Chrome 158

**Before:** [`7a3f148`](https://github.com/Tejanadh/ciphra/commit/7a3f1486a3e601f3c6b8b2b7210f4227edad8868) of 2026-11-28. **After:** [`6ec3d99`](https://github.com/Tejanadh/ciphra/commit/6ec3d99a5c1a8030bc3bf9c30b530dc70acb943b) of 2026-11-29.

| by scenario | | 1 → 2 | 2 → 2 | 4 → 2 | 8 → 2 | 16 → 2 | 24 → 2 | merge 24 → 1 |
|---|---|---|---|---|---|---|---|---|
| first run, including download | before | 12.10 s (download: 1.40 s, 6.5 MiB) | 11.52 s (download: 0.79 s, 11.6 MiB) | 28.63 s (download: 9.61 s, 21.6 MiB) | 39.92 s (download: 9.53 s, 41.9 MiB) | 74.63 s (download: 13.25 s, 84.2 MiB) | 117.83 s (download: 20.65 s, 138.6 MiB) | 111.27 s (download: 17.64 s, 133.1 MiB) |
| | after | 10.26 s (download: 1.36 s, 6.5 MiB) (-15 %) | 8.50 s (download: 1.19 s, 11.6 MiB) (-26 %) | 20.42 s (download: 1.07 s, 21.6 MiB) (-29 %) | 31.77 s (download: 8.36 s, 41.9 MiB) (-20 %) | 65.89 s (download: 10.31 s, 84.2 MiB) (-12 %) | 127.53 s (download: 25.11 s, 138.6 MiB) (+8 %) | 111.69 s (download: 19.02 s, 133.1 MiB) (+0 %) |
| warm | before | 0.36 s | 0.46 s | 0.66 s | 1.06 s | 1.78 s | 2.85 s | 2.84 s |
| | after | 0.31 s (-15 %) | 0.43 s | 0.63 s | 0.96 s (-10 %) | 1.91 s (+7 %) | 3.16 s (+11 %) | 3.10 s (+9 %) |
| first run after restart | before | 11.34 s | 10.24 s | 9.07 s | 11.41 s | 12.29 s | 17.00 s | 15.10 s |
| | after | 7.46 s (-34 %) | 7.61 s (-26 %) | 8.74 s (-4 %) | 9.29 s (-19 %) | 10.74 s (-13 %) | 19.11 s (+12 %) | 20.66 s (+37 % **!**) |
| repeated after restart | before | 0.34 s | 0.45 s | 0.69 s | 0.99 s | 1.71 s | 3.25 s | 4.43 s |
| | after | 0.30 s | 0.39 s (-14 %) | 0.66 s | 0.93 s (-6 %) | 1.71 s | 4.20 s (+29 %) | 3.82 s (-14 %) |

| by stage | | 1 → 2 | 2 → 2 | 4 → 2 | 8 → 2 | 16 → 2 | 24 → 2 | merge 24 → 1 |
|---|---|---|---|---|---|---|---|---|
| key load | before | 0.11 s | 0.11 s | 0.15 s | 0.28 s | 0.98 s | 1.29 s | 1.22 s |
| | after | 0.05 s (-55 % **!**) | 0.08 s | 0.14 s | 0.31 s | 0.90 s (-8 %) | 1.92 s (+49 % **!**) | 1.44 s (+18 %) |
| witness | before | 0.00 s | 0.00 s | 0.00 s | 0.00 s | 0.00 s | 0.00 s | 0.00 s |
| | after | 0.00 s | 0.00 s | 0.00 s | 0.00 s | 0.00 s | 0.00 s | 0.00 s |
| prove | before | 0.27 s | 0.38 s | 0.62 s | 0.96 s | 1.69 s | 3.26 s | 3.89 s |
| | after | 0.28 s | 0.35 s | 0.64 s | 0.91 s (-6 %) | 1.76 s (+5 %) | 4.46 s (+37 % **!**) | 3.62 s (-7 %) |

### Proof, last 12 commits

| commit | date | 1 → 2 | 2 → 2 | 4 → 2 | 8 → 2 | 16 → 2 | 24 → 2 | merge 24 → 1 |
|---|---|---|---|---|---|---|---|---|
| [`6ec3d99`](https://github.com/Tejanadh/ciphra/commit/6ec3d99a5c1a8030bc3bf9c30b530dc70acb943b) | 2026-11-29 | 0.28 s | 0.35 s | 0.64 s | 0.91 s | 1.76 s | 4.46 s | 3.62 s |
| [`7a3f148`](https://github.com/Tejanadh/ciphra/commit/7a3f1486a3e601f3c6b8b2b7210f4227edad8868) | 2026-11-28 | 0.27 s | 0.38 s | 0.62 s | 0.96 s | 1.69 s | 3.26 s | 3.89 s |
| [`c2d6c5f`](https://github.com/Tejanadh/ciphra/commit/c2d6c5f5ab6f421be5b1117d6d92ab13a4ac9dbd) | 2026-11-28 | 0.25 s | 0.63 s | 0.60 s | 0.96 s | 1.91 s | 3.54 s | 2.77 s |
| [`26b47a7`](https://github.com/Tejanadh/ciphra/commit/26b47a74f0c30b0d41ea006a3045f299ea8a918d) | 2026-11-27 | 0.30 s | 0.36 s | 0.62 s | 0.92 s | 1.60 s | 5.54 s | 2.69 s |
| [`f48f358`](https://github.com/Tejanadh/ciphra/commit/f48f358fd33e942784042ab2fa0f483de7edbe62) | 2026-11-27 | 0.17 s | 0.20 s | 0.29 s | 0.36 s | 0.77 s | 0.98 s | 0.90 s |
| [`0096072`](https://github.com/Tejanadh/ciphra/commit/0096072d346fecadbc8808b64b20648dc83d87f1) | 2026-11-27 | 0.24 s | 0.34 s | 0.59 s | 0.91 s | 1.62 s | 4.96 s | 3.26 s |
| [`25204cd`](https://github.com/Tejanadh/ciphra/commit/25204cd88acad8b72976b47b51eb0a9d5a926fa9) | 2026-11-27 | 0.30 s | 0.40 s | 0.62 s | 0.88 s | 1.84 s | 3.30 s | 2.63 s |
| [`751f890`](https://github.com/Tejanadh/ciphra/commit/751f89022a136086dd4c7da83ac8fc738d913d7c) | 2026-11-24 | 0.43 s | 0.37 s | 0.60 s | 1.01 s | 1.75 s | 3.05 s | 2.72 s |
| [`ade42ae`](https://github.com/Tejanadh/ciphra/commit/ade42aec600f8853ca49241452f2ec4642114036) | 2026-11-24 | 0.28 s | 0.46 s | 0.64 s | 1.12 s | 2.33 s | 3.47 s | 3.67 s |
| [`ad976a6`](https://github.com/Tejanadh/ciphra/commit/ad976a6174c6aed25981f4467898ef4f295a914c) | 2026-11-24 | 0.27 s | 0.97 s | 0.59 s | 1.09 s | 1.90 s | 4.25 s | 3.38 s |
| [`7a9f36d`](https://github.com/Tejanadh/ciphra/commit/7a9f36d68f557f9d701577049f1a2e15a5481239) | 2026-11-24 | 0.25 s | 0.36 s | 0.61 s | 0.92 s | 1.82 s | 3.12 s | 2.72 s |
| [`a1d0355`](https://github.com/Tejanadh/ciphra/commit/a1d03555e6efd27eae68e9d6a1c8365cb1a9f382) | 2026-11-23 | 0.13 s | 0.16 s | 0.27 s | 0.36 s | 0.56 s | 1.03 s | 1.01 s |

### First run after a restart, last 12 commits

| commit | date | 1 → 2 | 2 → 2 | 4 → 2 | 8 → 2 | 16 → 2 | 24 → 2 | merge 24 → 1 |
|---|---|---|---|---|---|---|---|---|
| [`6ec3d99`](https://github.com/Tejanadh/ciphra/commit/6ec3d99a5c1a8030bc3bf9c30b530dc70acb943b) | 2026-11-29 | 7.46 s | 7.61 s | 8.74 s | 9.29 s | 10.74 s | 19.11 s | 20.66 s |
| [`7a3f148`](https://github.com/Tejanadh/ciphra/commit/7a3f1486a3e601f3c6b8b2b7210f4227edad8868) | 2026-11-28 | 11.34 s | 10.24 s | 9.07 s | 11.41 s | 12.29 s | 17.00 s | 15.10 s |
| [`c2d6c5f`](https://github.com/Tejanadh/ciphra/commit/c2d6c5f5ab6f421be5b1117d6d92ab13a4ac9dbd) | 2026-11-28 | 8.70 s | 11.36 s | 8.59 s | 10.73 s | 10.72 s | 15.12 s | 11.47 s |
| [`26b47a7`](https://github.com/Tejanadh/ciphra/commit/26b47a74f0c30b0d41ea006a3045f299ea8a918d) | 2026-11-27 | 7.92 s | 8.20 s | 7.48 s | 9.30 s | 9.13 s | 21.24 s | 13.21 s |
| [`f48f358`](https://github.com/Tejanadh/ciphra/commit/f48f358fd33e942784042ab2fa0f483de7edbe62) | 2026-11-27 | 7.04 s | 6.58 s | 6.35 s | 6.76 s | 6.41 s | 6.74 s | 6.60 s |
| [`0096072`](https://github.com/Tejanadh/ciphra/commit/0096072d346fecadbc8808b64b20648dc83d87f1) | 2026-11-27 | 6.90 s | 6.14 s | 7.57 s | 7.89 s | 9.16 s | 19.43 s | 17.07 s |
| [`25204cd`](https://github.com/Tejanadh/ciphra/commit/25204cd88acad8b72976b47b51eb0a9d5a926fa9) | 2026-11-27 | 8.84 s | 9.71 s | 9.48 s | 7.44 s | 14.20 s | 17.95 s | 9.42 s |
| [`751f890`](https://github.com/Tejanadh/ciphra/commit/751f89022a136086dd4c7da83ac8fc738d913d7c) | 2026-11-24 | 14.43 s | 9.85 s | 8.07 s | 8.54 s | 9.46 s | 17.33 s | 10.22 s |
| [`ade42ae`](https://github.com/Tejanadh/ciphra/commit/ade42aec600f8853ca49241452f2ec4642114036) | 2026-11-24 | 11.61 s | 10.84 s | 11.70 s | 11.40 s | 15.29 s | 24.38 s | 17.34 s |
| [`ad976a6`](https://github.com/Tejanadh/ciphra/commit/ad976a6174c6aed25981f4467898ef4f295a914c) | 2026-11-24 | 11.35 s |  | 7.73 s | 13.03 s | 11.57 s | 14.91 s | 14.45 s |
| [`7a9f36d`](https://github.com/Tejanadh/ciphra/commit/7a9f36d68f557f9d701577049f1a2e15a5481239) | 2026-11-24 | 8.81 s | 8.82 s | 8.16 s | 8.61 s | 10.88 s | 13.76 s | 10.72 s |
| [`a1d0355`](https://github.com/Tejanadh/ciphra/commit/a1d03555e6efd27eae68e9d6a1c8365cb1a9f382) | 2026-11-23 | 5.58 s | 6.30 s | 5.94 s | 6.88 s | 5.79 s | 7.47 s | 7.53 s |
