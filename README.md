# Proof timing on main

Written by CI after every push to `main` (`scripts/proof-timing-history.mjs` on `main`), from headless Chrome on each CI runner. Runner numbers compare commits, not laptops: up to about 30 % between two commits can be the runner. The data is in `history/`, a line per commit.

## Linux x64, AMD EPYC 7763 64-Core Processor, 16 GiB, 4 threads, Chrome 158

**Before:** [`d5583b4`](https://github.com/Tejanadh/ciphra/commit/d5583b4d8e5df35d647b1a43bfaa12e174904700) of 2026-11-30. **After:** [`462b8c3`](https://github.com/Tejanadh/ciphra/commit/462b8c39eb6451c70c7f8de287994a87047a890a) of 2026-11-30.

| by scenario | | 1 → 2 | 2 → 2 | 4 → 2 | 8 → 2 | 16 → 2 | 24 → 2 | merge 24 → 1 |
|---|---|---|---|---|---|---|---|---|
| first run, including download | before | 4.21 s (download: 0.34 s, 6.5 MiB) | 8.34 s (download: 0.32 s, 11.6 MiB) | 12.39 s (download: 0.46 s, 21.6 MiB) | 23.92 s (download: 0.70 s, 41.9 MiB) | 45.92 s (download: 1.31 s, 84.2 MiB) | 72.65 s (download: 2.06 s, 138.6 MiB) | 70.04 s (download: 2.06 s, 133.1 MiB) |
| | after | 5.83 s (download: 0.46 s, 6.5 MiB) (+39 % **!**) | 11.71 s (download: 0.72 s, 11.6 MiB) (+40 % **!**) | 17.76 s (download: 0.64 s, 21.6 MiB) (+43 % **!**) | 33.80 s (download: 1.16 s, 41.9 MiB) (+41 % **!**) | 64.53 s (download: 1.84 s, 84.2 MiB) (+41 % **!**) | 103.25 s (download: 3.06 s, 138.6 MiB) (+42 % **!**) | 99.47 s (download: 2.70 s, 133.1 MiB) (+42 % **!**) |
| warm | before | 0.77 s | 1.26 s | 2.17 s | 3.89 s | 7.24 s | 11.71 s | 11.46 s |
| | after | 0.94 s (+23 %) | 1.62 s (+29 %) | 2.91 s (+34 %) | 4.98 s (+28 %) | 9.22 s (+27 %) | 15.30 s (+31 %) | 14.84 s (+29 %) |
| first run after restart | before | 0.90 s | 1.44 s | 2.42 s | 4.20 s | 7.78 s | 12.71 s | 12.34 s |
| | after | 1.25 s (+39 % **!**) | 1.87 s (+29 %) | 3.31 s (+37 % **!**) | 5.48 s (+30 %) | 10.47 s (+35 %) | 16.28 s (+28 %) | 16.20 s (+31 %) |
| repeated after restart | before | 0.93 s | 1.25 s | 2.16 s | 3.82 s | 7.18 s | 11.74 s | 11.53 s |
| | after | 1.45 s (+56 % **!**) | 1.64 s (+31 %) | 2.92 s (+35 % **!**) | 4.94 s (+29 %) | 9.21 s (+28 %) | 14.97 s (+27 %) | 15.11 s (+31 %) |

| by stage | | 1 → 2 | 2 → 2 | 4 → 2 | 8 → 2 | 16 → 2 | 24 → 2 | merge 24 → 1 |
|---|---|---|---|---|---|---|---|---|
| key load | before | 0.03 s | 0.05 s | 0.09 s | 0.16 s | 0.32 s | 0.51 s | 0.48 s |
| | after | 0.05 s | 0.07 s | 0.12 s | 0.22 s (+38 % **!**) | 0.41 s (+28 %) | 0.68 s (+33 %) | 0.68 s (+42 % **!**) |
| witness | before | 0.00 s | 0.00 s | 0.00 s | 0.00 s | 0.00 s | 0.00 s | 0.00 s |
| | after | 0.00 s | 0.00 s | 0.00 s | 0.00 s | 0.00 s | 0.00 s | 0.00 s |
| prove | before | 0.75 s | 1.23 s | 2.13 s | 3.81 s | 7.17 s | 11.72 s | 11.41 s |
| | after | 1.02 s (+35 % **!**) | 1.59 s (+30 %) | 2.86 s (+34 %) | 4.92 s (+29 %) | 9.21 s (+28 %) | 15.05 s (+28 %) | 14.84 s (+30 %) |

### Proof, last 20 commits

| commit | date | 1 → 2 | 2 → 2 | 4 → 2 | 8 → 2 | 16 → 2 | 24 → 2 | merge 24 → 1 |
|---|---|---|---|---|---|---|---|---|
| [`462b8c3`](https://github.com/Tejanadh/ciphra/commit/462b8c39eb6451c70c7f8de287994a87047a890a) | 2026-11-30 | 1.02 s | 1.59 s | 2.86 s | 4.92 s | 9.21 s | 15.05 s | 14.84 s |
| [`d5583b4`](https://github.com/Tejanadh/ciphra/commit/d5583b4d8e5df35d647b1a43bfaa12e174904700) | 2026-11-30 | 0.75 s | 1.23 s | 2.13 s | 3.81 s | 7.17 s | 11.72 s | 11.41 s |
| [`2319447`](https://github.com/Tejanadh/ciphra/commit/23194472a798f0e03093b2873cd1cf455720b7d2) | 2026-11-30 | 0.81 s | 1.17 s | 2.07 s | 3.72 s | 7.06 s | 11.50 s | 11.13 s |
| [`381f483`](https://github.com/Tejanadh/ciphra/commit/381f483732c1bae2952ee788b178cb08d5f5a2ce) | 2026-11-30 | 0.80 s | 1.16 s | 2.07 s | 3.71 s | 7.08 s | 11.61 s | 11.29 s |
| [`9a357a5`](https://github.com/Tejanadh/ciphra/commit/9a357a5532bc38f4a28155b2f81665e2f6aac0d0) | 2026-11-30 | 0.70 s | 1.33 s | 2.07 s | 3.74 s | 6.95 s | 11.52 s | 11.25 s |
| [`48f63e9`](https://github.com/Tejanadh/ciphra/commit/48f63e997e77652af501f1b7b4c874d11bc42364) | 2026-11-30 | 0.88 s | 1.78 s | 2.68 s | 4.68 s | 8.92 s | 14.57 s | 14.00 s |
| [`f371a16`](https://github.com/Tejanadh/ciphra/commit/f371a16bc965a7ae179d9ca452b894bc9fc1533f) | 2026-11-30 | 0.68 s | 1.20 s | 2.10 s | 3.78 s | 7.11 s | 11.85 s | 11.42 s |
| [`9e75ff5`](https://github.com/Tejanadh/ciphra/commit/9e75ff5b1386a978048cfb19dfbb05d2f224ba58) | 2026-11-30 | 0.93 s | 1.61 s | 2.83 s | 4.94 s | 9.15 s | 14.94 s | 14.54 s |
| [`eea2405`](https://github.com/Tejanadh/ciphra/commit/eea2405b8300a9906fd14d8a35783fa02e3a77bf) | 2026-11-30 | 0.69 s | 1.33 s | 2.07 s | 3.69 s | 6.97 s | 11.43 s | 11.10 s |
| [`595fa7c`](https://github.com/Tejanadh/ciphra/commit/595fa7c704a215c897d13ab288b9e43a81e96291) | 2026-11-30 | 0.84 s | 1.22 s | 2.16 s | 3.81 s | 7.20 s | 12.13 s | 11.86 s |
| [`c9a4863`](https://github.com/Tejanadh/ciphra/commit/c9a4863c2588f518b2fd321d2d890e010c0062fc) | 2026-11-30 | 0.76 s | 1.23 s | 2.12 s | 3.81 s | 7.16 s | 11.74 s | 11.45 s |
| [`8b1fa32`](https://github.com/Tejanadh/ciphra/commit/8b1fa32273a7cf130e1354c349b3d98f1097c9cf) | 2026-11-29 | 0.55 s | 1.21 s | 1.64 s | 2.96 s | 5.65 s | 9.48 s | 9.18 s |
| [`ee2239e`](https://github.com/Tejanadh/ciphra/commit/ee2239e977c33d724ee6919e0a0ffc1df9396e0d) | 2026-11-29 | 1.13 s | 1.64 s | 2.94 s | 5.13 s | 9.58 s | 15.60 s | 15.15 s |
| [`a8325b6`](https://github.com/Tejanadh/ciphra/commit/a8325b6127d0ae12037d1fb0a06b0c8658fa21e7) | 2026-11-29 | 1.11 s | 1.45 s | 2.66 s | 4.69 s | 8.74 s | 14.16 s | 13.92 s |
| [`9f216c2`](https://github.com/Tejanadh/ciphra/commit/9f216c2413984bf5f7adbf7bec59b90f2c0a2436) | 2026-11-29 | 0.69 s | 1.27 s | 2.11 s | 3.76 s | 7.15 s | 11.49 s | 11.39 s |
| [`6ec3d99`](https://github.com/Tejanadh/ciphra/commit/6ec3d99a5c1a8030bc3bf9c30b530dc70acb943b) | 2026-11-29 | 0.67 s | 0.92 s | 1.63 s | 3.00 s | 5.62 s | 9.44 s | 9.14 s |
| [`7a3f148`](https://github.com/Tejanadh/ciphra/commit/7a3f1486a3e601f3c6b8b2b7210f4227edad8868) | 2026-11-28 | 0.67 s | 1.27 s | 2.06 s | 3.69 s | 6.98 s | 11.39 s | 11.21 s |
| [`c2d6c5f`](https://github.com/Tejanadh/ciphra/commit/c2d6c5f5ab6f421be5b1117d6d92ab13a4ac9dbd) | 2026-11-28 | 1.06 s | 1.53 s | 2.77 s | 4.80 s | 9.04 s | 14.65 s | 14.26 s |
| [`26b47a7`](https://github.com/Tejanadh/ciphra/commit/26b47a74f0c30b0d41ea006a3045f299ea8a918d) | 2026-11-27 | 0.90 s | 1.50 s | 2.79 s | 4.86 s | 9.06 s | 14.89 s | 14.51 s |
| [`f48f358`](https://github.com/Tejanadh/ciphra/commit/f48f358fd33e942784042ab2fa0f483de7edbe62) | 2026-11-27 | 0.69 s | 1.41 s | 2.13 s | 3.82 s | 7.20 s | 11.65 s | 11.30 s |

### First run after a restart, last 20 commits

| commit | date | 1 → 2 | 2 → 2 | 4 → 2 | 8 → 2 | 16 → 2 | 24 → 2 | merge 24 → 1 |
|---|---|---|---|---|---|---|---|---|
| [`462b8c3`](https://github.com/Tejanadh/ciphra/commit/462b8c39eb6451c70c7f8de287994a87047a890a) | 2026-11-30 | 1.25 s | 1.87 s | 3.31 s | 5.48 s | 10.47 s | 16.28 s | 16.20 s |
| [`d5583b4`](https://github.com/Tejanadh/ciphra/commit/d5583b4d8e5df35d647b1a43bfaa12e174904700) | 2026-11-30 | 0.90 s | 1.44 s | 2.42 s | 4.20 s | 7.78 s | 12.71 s | 12.34 s |
| [`2319447`](https://github.com/Tejanadh/ciphra/commit/23194472a798f0e03093b2873cd1cf455720b7d2) | 2026-11-30 | 1.10 s | 1.37 s | 2.39 s | 4.21 s | 7.83 s | 12.58 s | 12.19 s |
| [`381f483`](https://github.com/Tejanadh/ciphra/commit/381f483732c1bae2952ee788b178cb08d5f5a2ce) | 2026-11-30 | 1.04 s | 1.37 s | 2.39 s | 4.17 s | 7.79 s | 12.66 s | 12.33 s |
| [`9a357a5`](https://github.com/Tejanadh/ciphra/commit/9a357a5532bc38f4a28155b2f81665e2f6aac0d0) | 2026-11-30 | 0.92 s | 1.50 s | 2.40 s | 4.16 s | 7.68 s | 12.56 s | 12.28 s |
| [`48f63e9`](https://github.com/Tejanadh/ciphra/commit/48f63e997e77652af501f1b7b4c874d11bc42364) | 2026-11-30 | 1.15 s | 2.21 s | 3.19 s | 5.20 s | 9.85 s | 15.87 s | 15.19 s |
| [`f371a16`](https://github.com/Tejanadh/ciphra/commit/f371a16bc965a7ae179d9ca452b894bc9fc1533f) | 2026-11-30 | 0.85 s | 1.40 s | 2.42 s | 4.23 s | 7.83 s | 13.01 s | 12.43 s |
| [`9e75ff5`](https://github.com/Tejanadh/ciphra/commit/9e75ff5b1386a978048cfb19dfbb05d2f224ba58) | 2026-11-30 | 1.28 s | 1.78 s | 3.21 s | 5.45 s | 9.95 s | 16.19 s | 15.77 s |
| [`eea2405`](https://github.com/Tejanadh/ciphra/commit/eea2405b8300a9906fd14d8a35783fa02e3a77bf) | 2026-11-30 | 1.20 s | 1.56 s | 2.37 s | 4.23 s | 7.67 s | 12.60 s | 12.16 s |
| [`595fa7c`](https://github.com/Tejanadh/ciphra/commit/595fa7c704a215c897d13ab288b9e43a81e96291) | 2026-11-30 | 1.06 s | 1.46 s | 2.45 s | 4.26 s | 7.89 s | 13.28 s | 12.75 s |
| [`c9a4863`](https://github.com/Tejanadh/ciphra/commit/c9a4863c2588f518b2fd321d2d890e010c0062fc) | 2026-11-30 | 0.95 s | 1.41 s | 2.37 s | 4.25 s | 7.78 s | 12.68 s | 12.45 s |
| [`8b1fa32`](https://github.com/Tejanadh/ciphra/commit/8b1fa32273a7cf130e1354c349b3d98f1097c9cf) | 2026-11-29 | 0.72 s | 1.50 s | 1.91 s | 3.44 s | 6.14 s | 10.38 s | 10.27 s |
| [`ee2239e`](https://github.com/Tejanadh/ciphra/commit/ee2239e977c33d724ee6919e0a0ffc1df9396e0d) | 2026-11-29 | 1.39 s | 1.92 s | 3.27 s | 5.69 s | 10.45 s | 16.67 s | 16.50 s |
| [`a8325b6`](https://github.com/Tejanadh/ciphra/commit/a8325b6127d0ae12037d1fb0a06b0c8658fa21e7) | 2026-11-29 | 1.32 s | 1.71 s | 2.97 s | 5.22 s | 9.57 s | 15.44 s | 15.19 s |
| [`9f216c2`](https://github.com/Tejanadh/ciphra/commit/9f216c2413984bf5f7adbf7bec59b90f2c0a2436) | 2026-11-29 | 0.84 s | 1.40 s | 2.40 s | 4.15 s | 7.96 s | 12.53 s | 12.55 s |
| [`6ec3d99`](https://github.com/Tejanadh/ciphra/commit/6ec3d99a5c1a8030bc3bf9c30b530dc70acb943b) | 2026-11-29 | 0.81 s | 1.07 s | 1.95 s | 3.33 s | 6.09 s | 10.33 s | 10.01 s |
| [`7a3f148`](https://github.com/Tejanadh/ciphra/commit/7a3f1486a3e601f3c6b8b2b7210f4227edad8868) | 2026-11-28 | 0.83 s | 1.37 s | 2.31 s | 4.13 s | 7.70 s | 12.49 s | 12.20 s |
| [`c2d6c5f`](https://github.com/Tejanadh/ciphra/commit/c2d6c5f5ab6f421be5b1117d6d92ab13a4ac9dbd) | 2026-11-28 | 1.42 s | 1.76 s | 3.04 s | 5.32 s | 9.84 s | 15.93 s | 15.47 s |
| [`26b47a7`](https://github.com/Tejanadh/ciphra/commit/26b47a74f0c30b0d41ea006a3045f299ea8a918d) | 2026-11-27 | 1.14 s | 1.73 s | 3.14 s | 5.41 s | 9.86 s | 16.27 s | 16.03 s |
| [`f48f358`](https://github.com/Tejanadh/ciphra/commit/f48f358fd33e942784042ab2fa0f483de7edbe62) | 2026-11-27 | 0.82 s | 1.68 s | 2.38 s | 4.24 s | 7.85 s | 12.54 s | 12.15 s |

## macOS arm64, Apple M2 Pro (Virtual), 14 GiB, 5 threads, Chrome 158

**Before:** [`d5583b4`](https://github.com/Tejanadh/ciphra/commit/d5583b4d8e5df35d647b1a43bfaa12e174904700) of 2026-11-30. **After:** [`462b8c3`](https://github.com/Tejanadh/ciphra/commit/462b8c39eb6451c70c7f8de287994a87047a890a) of 2026-11-30.

| by scenario | | 1 → 2 | 2 → 2 | 4 → 2 | 8 → 2 | 16 → 2 | 24 → 2 | merge 24 → 1 |
|---|---|---|---|---|---|---|---|---|
| first run, including download | before | 9.50 s (download: 6.11 s, 6.5 MiB) | 6.64 s (download: 2.35 s, 11.6 MiB) | 8.40 s (download: 0.70 s, 21.6 MiB) | 14.10 s (download: 0.97 s, 41.9 MiB) | 26.44 s (download: 1.28 s, 84.2 MiB) | 47.49 s (download: 7.08 s, 138.6 MiB) | 45.63 s (download: 6.03 s, 133.1 MiB) |
| | after | 10.07 s (download: 6.57 s, 6.5 MiB) (+6 %) | 5.97 s (download: 2.00 s, 11.6 MiB) (-10 %) | 9.15 s (download: 0.79 s, 21.6 MiB) (+9 %) | 14.97 s (download: 0.92 s, 41.9 MiB) (+6 %) | 31.03 s (download: 5.54 s, 84.2 MiB) (+17 %) | 48.00 s (download: 7.19 s, 138.6 MiB) (+1 %) | 47.19 s (download: 6.82 s, 133.1 MiB) (+3 %) |
| warm | before | 0.19 s | 0.20 s | 0.28 s | 0.41 s | 0.66 s | 0.99 s | 0.97 s |
| | after | 0.20 s | 0.20 s | 0.31 s | 0.41 s | 0.67 s | 0.94 s (-5 %) | 0.94 s |
| first run after restart | before | 5.70 s | 7.18 s | 5.95 s | 5.02 s | 6.22 s | 6.32 s | 6.25 s |
| | after | 6.34 s (+11 %) | 5.71 s (-20 %) | 6.63 s (+11 %) | 5.98 s (+19 %) | 6.22 s | 6.73 s (+7 %) | 6.33 s (+1 %) |
| repeated after restart | before | 0.15 s | 0.23 s | 0.26 s | 0.38 s | 0.82 s | 0.91 s | 0.98 s |
| | after | 0.17 s | 0.22 s | 0.33 s (+29 %) | 0.40 s | 0.69 s (-16 %) | 0.91 s | 0.89 s (-9 %) |

| by stage | | 1 → 2 | 2 → 2 | 4 → 2 | 8 → 2 | 16 → 2 | 24 → 2 | merge 24 → 1 |
|---|---|---|---|---|---|---|---|---|
| key load | before | 0.04 s | 0.06 s | 0.11 s | 0.18 s | 0.22 s | 0.54 s | 0.43 s |
| | after | 0.04 s | 0.05 s | 0.14 s | 0.20 s | 0.30 s (+36 % **!**) | 0.53 s | 0.45 s |
| witness | before | 0.00 s | 0.00 s | 0.00 s | 0.00 s | 0.00 s | 0.00 s | 0.00 s |
| | after | 0.00 s | 0.00 s | 0.00 s | 0.00 s | 0.00 s | 0.00 s | 0.00 s |
| prove | before | 0.13 s | 0.17 s | 0.23 s | 0.37 s | 0.71 s | 0.98 s | 0.95 s |
| | after | 0.14 s | 0.18 s | 0.27 s | 0.36 s | 0.74 s | 0.89 s (-9 %) | 0.89 s (-7 %) |

### Proof, last 20 commits

| commit | date | 1 → 2 | 2 → 2 | 4 → 2 | 8 → 2 | 16 → 2 | 24 → 2 | merge 24 → 1 |
|---|---|---|---|---|---|---|---|---|
| [`462b8c3`](https://github.com/Tejanadh/ciphra/commit/462b8c39eb6451c70c7f8de287994a87047a890a) | 2026-11-30 | 0.14 s | 0.18 s | 0.27 s | 0.36 s | 0.74 s | 0.89 s | 0.89 s |
| [`d5583b4`](https://github.com/Tejanadh/ciphra/commit/d5583b4d8e5df35d647b1a43bfaa12e174904700) | 2026-11-30 | 0.13 s | 0.17 s | 0.23 s | 0.37 s | 0.71 s | 0.98 s | 0.95 s |
| [`2319447`](https://github.com/Tejanadh/ciphra/commit/23194472a798f0e03093b2873cd1cf455720b7d2) | 2026-11-30 | 0.31 s | 0.39 s | 0.66 s | 1.03 s | 2.05 s | 4.64 s | 4.48 s |
| [`381f483`](https://github.com/Tejanadh/ciphra/commit/381f483732c1bae2952ee788b178cb08d5f5a2ce) | 2026-11-30 | 0.39 s | 0.37 s | 0.61 s | 1.07 s | 1.75 s | 3.50 s | 2.83 s |
| [`9a357a5`](https://github.com/Tejanadh/ciphra/commit/9a357a5532bc38f4a28155b2f81665e2f6aac0d0) | 2026-11-30 | 0.31 s | 0.58 s | 0.67 s | 1.04 s | 1.89 s | 4.52 s | 3.88 s |
| [`48f63e9`](https://github.com/Tejanadh/ciphra/commit/48f63e997e77652af501f1b7b4c874d11bc42364) | 2026-11-30 | 0.29 s | 0.41 s | 0.66 s | 0.99 s | 1.80 s | 3.77 s | 3.72 s |
| [`f371a16`](https://github.com/Tejanadh/ciphra/commit/f371a16bc965a7ae179d9ca452b894bc9fc1533f) | 2026-11-30 | 0.33 s | 0.37 s | 0.70 s | 1.05 s | 2.50 s | 5.33 s | 3.39 s |
| [`9e75ff5`](https://github.com/Tejanadh/ciphra/commit/9e75ff5b1386a978048cfb19dfbb05d2f224ba58) | 2026-11-30 | 0.29 s | 0.45 s | 0.73 s | 1.07 s | 3.30 s | 6.93 s | 5.94 s |
| [`eea2405`](https://github.com/Tejanadh/ciphra/commit/eea2405b8300a9906fd14d8a35783fa02e3a77bf) | 2026-11-30 | 0.30 s | 0.52 s | 0.67 s | 1.10 s | 2.37 s | 6.34 s | 3.34 s |
| [`595fa7c`](https://github.com/Tejanadh/ciphra/commit/595fa7c704a215c897d13ab288b9e43a81e96291) | 2026-11-30 | 0.26 s | 0.34 s | 0.64 s | 0.90 s | 1.52 s | 2.63 s | 2.45 s |
| [`c9a4863`](https://github.com/Tejanadh/ciphra/commit/c9a4863c2588f518b2fd321d2d890e010c0062fc) | 2026-11-30 | 0.26 s | 0.34 s | 0.60 s | 0.93 s | 1.64 s | 3.18 s | 3.10 s |
| [`8b1fa32`](https://github.com/Tejanadh/ciphra/commit/8b1fa32273a7cf130e1354c349b3d98f1097c9cf) | 2026-11-29 | 0.28 s | 0.36 s | 0.65 s | 0.92 s | 1.68 s | 3.90 s | 3.18 s |
| [`ee2239e`](https://github.com/Tejanadh/ciphra/commit/ee2239e977c33d724ee6919e0a0ffc1df9396e0d) | 2026-11-29 | 0.35 s | 0.40 s | 0.65 s | 1.03 s | 1.94 s | 3.68 s | 3.53 s |
| [`a8325b6`](https://github.com/Tejanadh/ciphra/commit/a8325b6127d0ae12037d1fb0a06b0c8658fa21e7) | 2026-11-29 | 0.29 s | 0.43 s | 0.64 s | 0.96 s | 2.02 s | 4.12 s | 3.70 s |
| [`9f216c2`](https://github.com/Tejanadh/ciphra/commit/9f216c2413984bf5f7adbf7bec59b90f2c0a2436) | 2026-11-29 | 0.17 s | 0.15 s | 0.22 s | 0.34 s | 0.56 s | 0.83 s | 0.83 s |
| [`6ec3d99`](https://github.com/Tejanadh/ciphra/commit/6ec3d99a5c1a8030bc3bf9c30b530dc70acb943b) | 2026-11-29 | 0.28 s | 0.35 s | 0.64 s | 0.91 s | 1.76 s | 4.46 s | 3.62 s |
| [`7a3f148`](https://github.com/Tejanadh/ciphra/commit/7a3f1486a3e601f3c6b8b2b7210f4227edad8868) | 2026-11-28 | 0.27 s | 0.38 s | 0.62 s | 0.96 s | 1.69 s | 3.26 s | 3.89 s |
| [`c2d6c5f`](https://github.com/Tejanadh/ciphra/commit/c2d6c5f5ab6f421be5b1117d6d92ab13a4ac9dbd) | 2026-11-28 | 0.25 s | 0.63 s | 0.60 s | 0.96 s | 1.91 s | 3.54 s | 2.77 s |
| [`26b47a7`](https://github.com/Tejanadh/ciphra/commit/26b47a74f0c30b0d41ea006a3045f299ea8a918d) | 2026-11-27 | 0.30 s | 0.36 s | 0.62 s | 0.92 s | 1.60 s | 5.54 s | 2.69 s |
| [`f48f358`](https://github.com/Tejanadh/ciphra/commit/f48f358fd33e942784042ab2fa0f483de7edbe62) | 2026-11-27 | 0.17 s | 0.20 s | 0.29 s | 0.36 s | 0.77 s | 0.98 s | 0.90 s |

### First run after a restart, last 20 commits

| commit | date | 1 → 2 | 2 → 2 | 4 → 2 | 8 → 2 | 16 → 2 | 24 → 2 | merge 24 → 1 |
|---|---|---|---|---|---|---|---|---|
| [`462b8c3`](https://github.com/Tejanadh/ciphra/commit/462b8c39eb6451c70c7f8de287994a87047a890a) | 2026-11-30 | 6.34 s | 5.71 s | 6.63 s | 5.98 s | 6.22 s | 6.73 s | 6.33 s |
| [`d5583b4`](https://github.com/Tejanadh/ciphra/commit/d5583b4d8e5df35d647b1a43bfaa12e174904700) | 2026-11-30 | 5.70 s | 7.18 s | 5.95 s | 5.02 s | 6.22 s | 6.32 s | 6.25 s |
| [`2319447`](https://github.com/Tejanadh/ciphra/commit/23194472a798f0e03093b2873cd1cf455720b7d2) | 2026-11-30 | 15.04 s | 10.04 s | 10.10 s | 12.71 s | 13.48 s | 21.40 s | 19.63 s |
| [`381f483`](https://github.com/Tejanadh/ciphra/commit/381f483732c1bae2952ee788b178cb08d5f5a2ce) | 2026-11-30 | 10.91 s | 9.92 s | 8.84 s | 13.25 s | 11.88 s | 20.19 s | 14.46 s |
| [`9a357a5`](https://github.com/Tejanadh/ciphra/commit/9a357a5532bc38f4a28155b2f81665e2f6aac0d0) | 2026-11-30 | 13.90 s | 13.16 s | 10.74 s | 14.25 s | 13.45 s | 21.43 s | 18.41 s |
| [`48f63e9`](https://github.com/Tejanadh/ciphra/commit/48f63e997e77652af501f1b7b4c874d11bc42364) | 2026-11-30 | 12.33 s | 10.33 s | 9.95 s | 11.62 s | 13.66 s | 17.93 s | 14.69 s |
| [`f371a16`](https://github.com/Tejanadh/ciphra/commit/f371a16bc965a7ae179d9ca452b894bc9fc1533f) | 2026-11-30 | 14.14 s | 7.45 s | 13.08 s | 12.86 s | 14.52 s | 24.63 s | 17.95 s |
| [`9e75ff5`](https://github.com/Tejanadh/ciphra/commit/9e75ff5b1386a978048cfb19dfbb05d2f224ba58) | 2026-11-30 | 16.08 s | 13.70 s | 17.37 s | 15.54 s | 23.84 s | 28.54 s | 27.29 s |
| [`eea2405`](https://github.com/Tejanadh/ciphra/commit/eea2405b8300a9906fd14d8a35783fa02e3a77bf) | 2026-11-30 | 12.13 s | 12.58 s | 12.13 s | 10.32 s | 14.90 s | 21.89 s | 20.48 s |
| [`595fa7c`](https://github.com/Tejanadh/ciphra/commit/595fa7c704a215c897d13ab288b9e43a81e96291) | 2026-11-30 | 7.27 s | 7.37 s | 7.71 s | 8.50 s | 8.98 s | 10.38 s | 11.35 s |
| [`c9a4863`](https://github.com/Tejanadh/ciphra/commit/c9a4863c2588f518b2fd321d2d890e010c0062fc) | 2026-11-30 | 8.45 s | 7.59 s | 7.54 s | 10.00 s | 11.29 s | 14.35 s | 11.58 s |
| [`8b1fa32`](https://github.com/Tejanadh/ciphra/commit/8b1fa32273a7cf130e1354c349b3d98f1097c9cf) | 2026-11-29 | 9.47 s | 9.60 s | 9.42 s | 9.81 s | 9.49 s | 13.42 s | 11.13 s |
| [`ee2239e`](https://github.com/Tejanadh/ciphra/commit/ee2239e977c33d724ee6919e0a0ffc1df9396e0d) | 2026-11-29 | 9.99 s | 8.32 s | 10.11 s | 10.89 s | 13.90 s | 19.01 s | 15.10 s |
| [`a8325b6`](https://github.com/Tejanadh/ciphra/commit/a8325b6127d0ae12037d1fb0a06b0c8658fa21e7) | 2026-11-29 | 11.75 s | 11.90 s | 10.66 s | 11.48 s | 12.51 s | 13.32 s | 19.12 s |
| [`9f216c2`](https://github.com/Tejanadh/ciphra/commit/9f216c2413984bf5f7adbf7bec59b90f2c0a2436) | 2026-11-29 | 5.34 s | 5.78 s | 5.54 s | 5.01 s | 5.17 s | 6.10 s | 5.64 s |
| [`6ec3d99`](https://github.com/Tejanadh/ciphra/commit/6ec3d99a5c1a8030bc3bf9c30b530dc70acb943b) | 2026-11-29 | 7.46 s | 7.61 s | 8.74 s | 9.29 s | 10.74 s | 19.11 s | 20.66 s |
| [`7a3f148`](https://github.com/Tejanadh/ciphra/commit/7a3f1486a3e601f3c6b8b2b7210f4227edad8868) | 2026-11-28 | 11.34 s | 10.24 s | 9.07 s | 11.41 s | 12.29 s | 17.00 s | 15.10 s |
| [`c2d6c5f`](https://github.com/Tejanadh/ciphra/commit/c2d6c5f5ab6f421be5b1117d6d92ab13a4ac9dbd) | 2026-11-28 | 8.70 s | 11.36 s | 8.59 s | 10.73 s | 10.72 s | 15.12 s | 11.47 s |
| [`26b47a7`](https://github.com/Tejanadh/ciphra/commit/26b47a74f0c30b0d41ea006a3045f299ea8a918d) | 2026-11-27 | 7.92 s | 8.20 s | 7.48 s | 9.30 s | 9.13 s | 21.24 s | 13.21 s |
| [`f48f358`](https://github.com/Tejanadh/ciphra/commit/f48f358fd33e942784042ab2fa0f483de7edbe62) | 2026-11-27 | 7.04 s | 6.58 s | 6.35 s | 6.76 s | 6.41 s | 6.74 s | 6.60 s |
