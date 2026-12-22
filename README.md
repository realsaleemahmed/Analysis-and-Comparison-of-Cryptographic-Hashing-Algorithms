# Cryptographic Hash Analyzer

**Benchmark MD5, SHA-1, SHA-256 and SHA-512 in your browser, and see why a fast hash is great for checking files but dangerous for storing passwords.**

**Live demo:** https://analysis-and-comparison-of-cryptogr.vercel.app

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![CryptoJS](https://img.shields.io/badge/CryptoJS-4.2-2B3FB8)

![Screenshot of the Hash Analyzer: input, algorithm toggles and the speed benchmark](docs/screenshot.png)

---

## Why this exists

Hash functions answer two very different questions:

| Use case | What you want | Good choice |
| --- | --- | --- |
| **Data integrity**: did this file change? | Fast, collision-resistant | SHA-256 / SHA-512 |
| **Password storage**: protect users if the database leaks | **Slow on purpose**, salted | PBKDF2, bcrypt, Argon2 |

The analyzer makes that trade-off visible. You can watch how many hashes per second each algorithm manages, which is exactly how many guesses per second an attacker gets.

## Features

- **Fair speed benchmark.** Each algorithm is warmed up first, then timed over up to 2,000 runs. Results show the average time per hash (µs) and hashes per second, so one slow first call can't skew the chart.
- **Visual race.** Bars are colour-coded by security status: red for broken, amber for insecure, green for secure.
- **Security verdicts.** Every result card shows the digest, its size in bits, and what the algorithm is and isn't safe for.
- **PBKDF2 demo.** Drag the iterations slider (1,000 to 300,000) and see how deliberately slow hashing works. It uses a fresh random salt each time and compares the cost with a single SHA-256.
- **Collision primer.** Why MD5 (2004) and SHA-1 (SHAttered, 2017) are considered broken.
- **Private by design.** Everything runs locally in your browser; nothing you type is sent anywhere.
- **Responsive**, keyboard-accessible, and respects reduced-motion settings.

## How the benchmark works

```js
// warm up so the JIT compiler doesn't punish the first algorithm
for (let i = 0; i < 30; i++) hash(input);

const start = performance.now();
for (let i = 0; i < runs; i++) hash(input);
const msPerHash = (performance.now() - start) / runs;
```

For very large inputs the number of runs scales down so the page stays responsive.

> Results depend on your device and browser. CryptoJS is a pure-JavaScript library, so the absolute numbers are slower than native code; the comparison between algorithms is what matters.

## Run it locally

No build step and no dependencies to install.

```bash
git clone https://github.com/realsaleemahmed/Analysis-and-Comparison-of-Cryptographic-Hashing-Algorithms.git
cd Analysis-and-Comparison-of-Cryptographic-Hashing-Algorithms
python -m http.server 8000   # or just open index.html
```

Then open http://localhost:8000.

## Project structure

```
index.html        page layout and content
hash_style.css    design (paper-and-ink theme, responsive layout)
hash_script.js    benchmark, result cards, PBKDF2 demo
docs/             screenshot used in this README
```

## Tech

- Vanilla HTML, CSS and JavaScript
- [CryptoJS 4.2](https://cryptojs.gitbook.io/docs/) for MD5, SHA-1, SHA-2 and PBKDF2
- Deployed on Vercel

## Author

**Saleem Ahmed**, software engineer (full-stack)
[Portfolio](https://saleemahmed.vercel.app) · [GitHub](https://github.com/realsaleemahmed) · [LinkedIn](https://www.linkedin.com/in/realsaleemahmed)

## License

MIT
