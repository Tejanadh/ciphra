# Proof timing on main

Written by CI after every push to `main` (`scripts/proof-timing-history.mjs` on `main`), from headless Chrome on each CI runner. Runner numbers compare commits, not laptops: up to about 30 % between two commits can be the runner. The data is in `history/`, a line per commit.

## Linux x64, AMD EPYC 9V74 80-Core Processor, 16 GiB, 4 threads, Chrome 158

**Before:** [`9e75ff5`](https://github.com/Tejanadh/ciphra/commit/9e75ff5b1386a978048cfb19dfbb05d2f224ba58) of 2026-11-30. **After:** [`f371a16`](https://github.com/Tejanadh/ciphra/commit/f371a16bc965a7ae179d9ca452b894bc9fc1533f) of 2026-11-30.

| by scenario | | 1 → 2 | 2 → 2 | 4 → 2 | 8 → 2 | 16 → 2 | 24 → 2 | merge 24 → 1 |
|---|---|---|---|---|---|---|---|---|
| first run, including download | before | 5.77 s (download: 0.71 s, 6.5 MiB) | 10.64 s (download: 0.51 s, 11.6 MiB) | 16.60 s (download: 0.73 s, 21.6 MiB) | 31.41 s (download: 1.16 s, 41.9 MiB) | 60.71 s (download: 1.93 s, 84.2 MiB) | 95.97 s (download: 2.79 s, 138.6 MiB) | 92.48 s (download: 2.74 s, 133.1 MiB) |
| | after | 5.00 s (download: 0.54 s, 6.5 MiB) (-13 %) | 9.86 s (download: 0.63 s, 11.6 MiB) (-7 %) | 14.63 s (download: 0.53 s, 21.6 MiB) (-12 %) | 28.14 s (download: 1.02 s, 41.9 MiB) (-10 %) | 54.19 s (download: 1.63 s, 84.2 MiB) (-11 %) | 86.20 s (download: 2.50 s, 138.6 MiB) (-10 %) | 83.31 s (download: 2.31 s, 133.1 MiB) (-10 %) |
| warm | before | 0.94 s | 1.83 s | 2.85 s | 4.99 s | 9.23 s | 14.95 s | 14.58 s |
| | after | 0.70 s (-25 %) | 1.47 s (-20 %) | 2.14 s (-25 %) | 3.79 s (-24 %) | 7.12 s (-23 %) | 12.08 s (-19 %) | 11.47 s (-21 %) |
| first run after restart | before | 1.28 s | 1.78 s | 3.21 s | 5.45 s | 9.95 s | 16.19 s | 15.77 s |
| | after | 0.85 s (-34 %) | 1.40 s (-22 %) | 2.42 s (-24 %) | 4.23 s (-22 %) | 7.83 s (-21 %) | 13.01 s (-20 %) | 12.43 s (-21 %) |
| repeated after restart | before | 0.97 s | 1.58 s | 2.90 s | 4.90 s | 9.16 s | 15.12 s | 14.61 s |
| | after | 0.72 s (-25 %) | 1.24 s (-21 %) | 2.15 s (-26 %) | 3.82 s (-22 %) | 7.07 s (-23 %) | 11.80 s (-22 %) | 11.23 s (-23 %) |

| by stage | | 1 → 2 | 2 → 2 | 4 → 2 | 8 → 2 | 16 → 2 | 24 → 2 | merge 24 → 1 |
|---|---|---|---|---|---|---|---|---|
| key load | before | 0.05 s | 0.06 s | 0.11 s | 0.20 s | 0.41 s | 0.62 s | 0.59 s |
| | after | 0.04 s | 0.05 s | 0.09 s | 0.18 s | 0.33 s (-20 %) | 0.57 s (-8 %) | 0.52 s (-12 %) |
| witness | before | 0.00 s | 0.00 s | 0.00 s | 0.00 s | 0.00 s | 0.00 s | 0.00 s |
| | after | 0.00 s | 0.00 s | 0.00 s | 0.00 s | 0.00 s | 0.00 s | 0.00 s |
| prove | before | 0.93 s | 1.61 s | 2.83 s | 4.94 s | 9.15 s | 14.94 s | 14.54 s |
| | after | 0.68 s (-27 %) | 1.20 s (-25 %) | 2.10 s (-26 %) | 3.78 s (-24 %) | 7.11 s (-22 %) | 11.85 s (-21 %) | 11.42 s (-21 %) |

### Proof, last 20 commits

| commit | date | 1 → 2 | 2 → 2 | 4 → 2 | 8 → 2 | 16 → 2 | 24 → 2 | merge 24 → 1 |
|---|---|---|---|---|---|---|---|---|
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
| [`0096072`](https://github.com/Tejanadh/ciphra/commit/0096072d346fecadbc8808b64b20648dc83d87f1) | 2026-11-27 | 0.94 s | 1.57 s | 2.83 s | 4.92 s | 9.52 s | 15.34 s | 14.84 s |
| [`25204cd`](https://github.com/Tejanadh/ciphra/commit/25204cd88acad8b72976b47b51eb0a9d5a926fa9) | 2026-11-27 | 0.68 s | 1.34 s | 2.08 s | 3.70 s | 7.03 s | 11.47 s | 11.13 s |
| [`751f890`](https://github.com/Tejanadh/ciphra/commit/751f89022a136086dd4c7da83ac8fc738d913d7c) | 2026-11-24 | 0.72 s | 1.42 s | 2.12 s | 3.80 s | 7.13 s | 11.58 s | 11.31 s |
| [`ade42ae`](https://github.com/Tejanadh/ciphra/commit/ade42aec600f8853ca49241452f2ec4642114036) | 2026-11-24 | 1.10 s | 1.45 s | 2.67 s | 4.61 s | 8.79 s | 14.25 s | 13.86 s |
| [`ad976a6`](https://github.com/Tejanadh/ciphra/commit/ad976a6174c6aed25981f4467898ef4f295a914c) | 2026-11-24 | 0.73 s | 1.19 s | 2.08 s | 3.73 s | 7.01 s | 11.49 s | 11.23 s |
| [`7a9f36d`](https://github.com/Tejanadh/ciphra/commit/7a9f36d68f557f9d701577049f1a2e15a5481239) | 2026-11-24 | 0.69 s | 1.24 s | 2.10 s | 3.77 s | 7.16 s | 11.86 s | 11.36 s |

### First run after a restart, last 20 commits

| commit | date | 1 → 2 | 2 → 2 | 4 → 2 | 8 → 2 | 16 → 2 | 24 → 2 | merge 24 → 1 |
|---|---|---|---|---|---|---|---|---|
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
| [`0096072`](https://github.com/Tejanadh/ciphra/commit/0096072d346fecadbc8808b64b20648dc83d87f1) | 2026-11-27 | 1.13 s | 1.79 s | 3.19 s | 5.49 s | 10.39 s | 16.66 s | 16.04 s |
| [`25204cd`](https://github.com/Tejanadh/ciphra/commit/25204cd88acad8b72976b47b51eb0a9d5a926fa9) | 2026-11-27 | 1.04 s | 1.36 s | 2.34 s | 4.15 s | 7.67 s | 12.53 s | 12.05 s |
| [`751f890`](https://github.com/Tejanadh/ciphra/commit/751f89022a136086dd4c7da83ac8fc738d913d7c) | 2026-11-24 | 0.85 s | 1.71 s | 2.36 s | 4.19 s | 7.78 s | 12.56 s | 12.23 s |
| [`ade42ae`](https://github.com/Tejanadh/ciphra/commit/ade42aec600f8853ca49241452f2ec4642114036) | 2026-11-24 | 1.21 s | 1.67 s | 3.02 s | 5.21 s | 9.66 s | 15.52 s | 15.11 s |
| [`ad976a6`](https://github.com/Tejanadh/ciphra/commit/ad976a6174c6aed25981f4467898ef4f295a914c) | 2026-11-24 | 0.95 s | 1.34 s | 2.32 s | 4.06 s | 7.62 s | 12.40 s | 12.18 s |
| [`7a9f36d`](https://github.com/Tejanadh/ciphra/commit/7a9f36d68f557f9d701577049f1a2e15a5481239) | 2026-11-24 | 0.89 s | 1.42 s | 2.35 s | 4.20 s | 7.86 s | 12.89 s | 12.43 s |

## macOS arm64, Apple M1 (Virtual), 7 GiB, 3 threads, Chrome 158

**Before:** [`9e75ff5`](https://github.com/Tejanadh/ciphra/commit/9e75ff5b1386a978048cfb19dfbb05d2f224ba58) of 2026-11-30. **After:** [`f371a16`](https://github.com/Tejanadh/ciphra/commit/f371a16bc965a7ae179d9ca452b894bc9fc1533f) of 2026-11-30.

| by scenario | | 1 → 2 | 2 → 2 | 4 → 2 | 8 → 2 | 16 → 2 | 24 → 2 | merge 24 → 1 |
|---|---|---|---|---|---|---|---|---|
| first run, including download | before | 19.70 s (download: 3.05 s, 6.5 MiB) | 24.40 s (download: 12.78 s, 11.6 MiB) | 27.43 s (download: 4.38 s, 21.6 MiB) | 63.52 s (download: 20.85 s, 41.9 MiB) | 110.76 s (download: 26.82 s, 84.2 MiB) | 152.89 s (download: 40.37 s, 138.6 MiB) | 156.48 s (download: 31.67 s, 133.1 MiB) |
| | after | 15.55 s (download: 2.19 s, 6.5 MiB) (-21 %) | 23.25 s (download: 12.11 s, 11.6 MiB) (-5 %) | 29.43 s (download: 10.00 s, 21.6 MiB) (+7 %) | 45.03 s (download: 13.55 s, 41.9 MiB) (-29 %) | 84.53 s (download: 16.24 s, 84.2 MiB) (-24 %) | 137.31 s (download: 30.61 s, 138.6 MiB) (-10 %) | 118.05 s (download: 21.98 s, 133.1 MiB) (-25 %) |
| warm | before | 0.38 s | 0.49 s | 0.78 s | 1.21 s | 2.15 s | 3.27 s | 4.81 s |
| | after | 0.36 s | 0.44 s (-11 %) | 0.79 s | 1.13 s (-6 %) | 2.35 s (+10 %) | 3.45 s (+5 %) | 2.71 s (-44 % **!**) |
| first run after restart | before | 16.08 s | 13.70 s | 17.37 s | 15.54 s | 23.84 s | 28.54 s | 27.29 s |
| | after | 14.14 s (-12 %) | 7.45 s (-46 % **!**) | 13.08 s (-25 %) | 12.86 s (-17 %) | 14.52 s (-39 % **!**) | 24.63 s (-14 %) | 17.95 s (-34 %) |
| repeated after restart | before | 0.37 s | 0.53 s | 0.75 s | 1.07 s | 2.40 s | 8.86 s | 3.50 s |
| | after | 0.38 s | 0.43 s (-19 %) | 0.71 s | 1.03 s | 2.08 s (-13 %) | 4.68 s (-47 % **!**) | 3.61 s (+3 %) |

| by stage | | 1 → 2 | 2 → 2 | 4 → 2 | 8 → 2 | 16 → 2 | 24 → 2 | merge 24 → 1 |
|---|---|---|---|---|---|---|---|---|
| key load | before | 0.11 s | 0.13 s | 0.25 s | 0.43 s | 1.27 s | 2.16 s | 2.62 s |
| | after | 0.15 s | 0.08 s (-38 % **!**) | 0.18 s (-28 %) | 0.49 s (+14 %) | 0.87 s (-31 %) | 1.48 s (-31 %) | 1.43 s (-45 % **!**) |
| witness | before | 0.00 s | 0.00 s | 0.00 s | 0.00 s | 0.00 s | 0.00 s | 0.00 s |
| | after | 0.00 s | 0.00 s | 0.00 s | 0.00 s | 0.00 s | 0.00 s | 0.00 s |
| prove | before | 0.29 s | 0.45 s | 0.73 s | 1.07 s | 3.30 s | 6.93 s | 5.94 s |
| | after | 0.33 s | 0.37 s (-17 %) | 0.70 s | 1.05 s | 2.50 s (-24 %) | 5.33 s (-23 %) | 3.39 s (-43 % **!**) |

### Proof, last 20 commits

| commit | date | 1 → 2 | 2 → 2 | 4 → 2 | 8 → 2 | 16 → 2 | 24 → 2 | merge 24 → 1 |
|---|---|---|---|---|---|---|---|---|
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
| [`0096072`](https://github.com/Tejanadh/ciphra/commit/0096072d346fecadbc8808b64b20648dc83d87f1) | 2026-11-27 | 0.24 s | 0.34 s | 0.59 s | 0.91 s | 1.62 s | 4.96 s | 3.26 s |
| [`25204cd`](https://github.com/Tejanadh/ciphra/commit/25204cd88acad8b72976b47b51eb0a9d5a926fa9) | 2026-11-27 | 0.30 s | 0.40 s | 0.62 s | 0.88 s | 1.84 s | 3.30 s | 2.63 s |
| [`751f890`](https://github.com/Tejanadh/ciphra/commit/751f89022a136086dd4c7da83ac8fc738d913d7c) | 2026-11-24 | 0.43 s | 0.37 s | 0.60 s | 1.01 s | 1.75 s | 3.05 s | 2.72 s |
| [`ade42ae`](https://github.com/Tejanadh/ciphra/commit/ade42aec600f8853ca49241452f2ec4642114036) | 2026-11-24 | 0.28 s | 0.46 s | 0.64 s | 1.12 s | 2.33 s | 3.47 s | 3.67 s |
| [`ad976a6`](https://github.com/Tejanadh/ciphra/commit/ad976a6174c6aed25981f4467898ef4f295a914c) | 2026-11-24 | 0.27 s | 0.97 s | 0.59 s | 1.09 s | 1.90 s | 4.25 s | 3.38 s |
| [`7a9f36d`](https://github.com/Tejanadh/ciphra/commit/7a9f36d68f557f9d701577049f1a2e15a5481239) | 2026-11-24 | 0.25 s | 0.36 s | 0.61 s | 0.92 s | 1.82 s | 3.12 s | 2.72 s |

### First run after a restart, last 20 commits

| commit | date | 1 → 2 | 2 → 2 | 4 → 2 | 8 → 2 | 16 → 2 | 24 → 2 | merge 24 → 1 |
|---|---|---|---|---|---|---|---|---|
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
| [`0096072`](https://github.com/Tejanadh/ciphra/commit/0096072d346fecadbc8808b64b20648dc83d87f1) | 2026-11-27 | 6.90 s | 6.14 s | 7.57 s | 7.89 s | 9.16 s | 19.43 s | 17.07 s |
| [`25204cd`](https://github.com/Tejanadh/ciphra/commit/25204cd88acad8b72976b47b51eb0a9d5a926fa9) | 2026-11-27 | 8.84 s | 9.71 s | 9.48 s | 7.44 s | 14.20 s | 17.95 s | 9.42 s |
| [`751f890`](https://github.com/Tejanadh/ciphra/commit/751f89022a136086dd4c7da83ac8fc738d913d7c) | 2026-11-24 | 14.43 s | 9.85 s | 8.07 s | 8.54 s | 9.46 s | 17.33 s | 10.22 s |
| [`ade42ae`](https://github.com/Tejanadh/ciphra/commit/ade42aec600f8853ca49241452f2ec4642114036) | 2026-11-24 | 11.61 s | 10.84 s | 11.70 s | 11.40 s | 15.29 s | 24.38 s | 17.34 s |
| [`ad976a6`](https://github.com/Tejanadh/ciphra/commit/ad976a6174c6aed25981f4467898ef4f295a914c) | 2026-11-24 | 11.35 s |  | 7.73 s | 13.03 s | 11.57 s | 14.91 s | 14.45 s |
| [`7a9f36d`](https://github.com/Tejanadh/ciphra/commit/7a9f36d68f557f9d701577049f1a2e15a5481239) | 2026-11-24 | 8.81 s | 8.82 s | 8.16 s | 8.61 s | 10.88 s | 13.76 s | 10.72 s |
