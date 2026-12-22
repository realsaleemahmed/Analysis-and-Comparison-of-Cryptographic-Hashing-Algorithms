const $ = id => document.getElementById(id);
const hashButton = $('hashButton');
const resultsArea = $('resultsArea');
const chartContainer = $('chartContainer');

const ALGORITHMS = [
    { name: 'MD5', func: CryptoJS.MD5, checkbox: $('check-md5') },
    { name: 'SHA-1', func: CryptoJS.SHA1, checkbox: $('check-sha1') },
    { name: 'SHA-256', func: CryptoJS.SHA256, checkbox: $('check-sha256') },
    { name: 'SHA-512', func: CryptoJS.SHA512, checkbox: $('check-sha512') }
];

const SECURITY = {
    'MD5': { level: 'BROKEN', tone: 'red', text: 'Collisions are easy to produce. Fine for a quick checksum, never for passwords or integrity checks that matter.' },
    'SHA-1': { level: 'INSECURE', tone: 'amber', text: 'A real collision was shown in 2017. Being phased out; do not use it in new systems.' },
    'SHA-256': { level: 'SECURE', tone: 'green', text: 'Today’s standard for data integrity. Still far too fast to store passwords directly: use PBKDF2, bcrypt or Argon2.' },
    'SHA-512': { level: 'SECURE', tone: 'green', text: 'Secure and often quicker than SHA-256 on 64-bit CPUs. Same rule: too fast for raw password storage.' }
};

// Time one algorithm fairly: warm up first, then average over many runs.
function benchmark(func, input, runs) {
    for (let i = 0; i < 30; i++) func(input);
    const start = performance.now();
    for (let i = 0; i < runs; i++) func(input);
    return (performance.now() - start) / runs; // ms per hash
}

function formatTime(ms) {
    const us = ms * 1000;
    return us < 1000 ? `${us.toFixed(1)} µs` : `${ms.toFixed(2)} ms`;
}

function runAnalysis() {
    const input = $('inputText').value;
    resultsArea.innerHTML = '';

    if (input.length === 0) {
        resultsArea.innerHTML = '<div class="notice">Type something to hash first.</div>';
        chartContainer.innerHTML = '<p class="empty">Nothing to race yet.</p>';
        return;
    }
    const selected = ALGORITHMS.filter(a => a.checkbox.checked);
    if (selected.length === 0) {
        resultsArea.innerHTML = '<div class="notice">Pick at least one algorithm.</div>';
        return;
    }

    // Keep the total work reasonable for very large inputs.
    const runs = Math.max(50, Math.min(2000, Math.round(400000 / Math.max(input.length, 1))));
    $('runsLabel').textContent = runs.toLocaleString();

    hashButton.disabled = true;
    hashButton.textContent = 'Benchmarking…';

    // Let the UI repaint before the heavy loop.
    setTimeout(() => {
        const results = selected.map(algo => {
            const time = benchmark(algo.func, input, runs);
            const hash = algo.func(input).toString(CryptoJS.enc.Hex);
            return { name: algo.name, time, hash, ...SECURITY[algo.name] };
        });

        renderChart(results);
        renderCards(results);
        hashButton.disabled = false;
        hashButton.textContent = 'Hash & analyze';
    }, 30);
}

function renderChart(results) {
    chartContainer.innerHTML = '';
    const max = Math.max(...results.map(r => r.time));
    [...results].sort((a, b) => a.time - b.time).forEach(r => {
        const row = document.createElement('div');
        row.className = 'bar-row';
        const perSec = Math.round(1000 / r.time).toLocaleString();
        row.innerHTML = `
            <span class="bar-name">${r.name}</span>
            <div class="bar-track"><div class="bar ${r.tone}"></div></div>
            <span class="bar-time">${formatTime(r.time)}<small>${perSec}/sec</small></span>`;
        chartContainer.appendChild(row);
        const bar = row.querySelector('.bar');
        requestAnimationFrame(() => requestAnimationFrame(() => { bar.style.width = `${Math.max((r.time / max) * 100, 3)}%`; }));
    });
}

function renderCards(results) {
    resultsArea.innerHTML = results.map(r => `
        <article class="res">
            <div class="res-head">
                <h3 class="res-name">${r.name}</h3>
                <span class="badge b-${r.tone}">${r.level}</span>
            </div>
            <div class="hash"><span>${r.hash}</span><button class="copy" type="button" data-hash="${r.hash}">Copy</button></div>
            <div class="res-meta"><span>${r.hash.length * 4}-bit digest</span><span>avg <b>${formatTime(r.time)}</b> per hash</span></div>
            <p class="why">${r.text}</p>
        </article>`).join('');
}

resultsArea.addEventListener('click', e => {
    const btn = e.target.closest('.copy');
    if (!btn) return;
    navigator.clipboard?.writeText(btn.dataset.hash).then(() => {
        btn.textContent = 'Copied';
        setTimeout(() => { btn.textContent = 'Copy'; }, 1200);
    });
});

hashButton.addEventListener('click', runAnalysis);
window.addEventListener('load', runAnalysis);

// --- PBKDF2 demo ---
const pbkdf2Button = $('pbkdf2Button');
const pbkdf2Result = $('pbkdf2Result');
const pbkdf2Slider = $('pbkdf2Iterations');
const pbkdf2Label = $('pbkdf2IterationsLabel');

pbkdf2Slider.addEventListener('input', () => {
    pbkdf2Label.textContent = parseInt(pbkdf2Slider.value, 10).toLocaleString();
});

pbkdf2Button.addEventListener('click', () => {
    const password = $('pbkdf2Password').value;
    const iterations = parseInt(pbkdf2Slider.value, 10);
    pbkdf2Result.hidden = false;

    if (password.length === 0) {
        pbkdf2Result.textContent = 'Type a password first.';
        return;
    }

    pbkdf2Result.textContent = `Hashing with ${iterations.toLocaleString()} iterations…`;
    pbkdf2Button.disabled = true;
    pbkdf2Button.textContent = 'Hashing…';

    setTimeout(() => {
        try {
            const start = performance.now();
            const salt = CryptoJS.lib.WordArray.random(16); // fresh random salt every time
            const key = CryptoJS.PBKDF2(password, salt, { keySize: 512 / 32, iterations });
            const took = performance.now() - start;
            const slower = Math.round(took / Math.max(benchmark(ALGORITHMS[2].func, password, 200), 0.0001)).toLocaleString();
            pbkdf2Result.innerHTML = `
                <p><b>${took.toFixed(0)} ms</b> for ${iterations.toLocaleString()} iterations, about <b>${slower}×</b> slower than one SHA-256.</p>
                <p class="k">Derived key (512-bit)</p><p class="v green">${key.toString(CryptoJS.enc.Hex)}</p>
                <p class="k">Random salt</p><p class="v">${salt.toString(CryptoJS.enc.Hex)}</p>`;
        } catch (err) {
            console.error(err);
            pbkdf2Result.textContent = 'Something went wrong while hashing.';
        }
        pbkdf2Button.disabled = false;
        pbkdf2Button.textContent = 'Hash with PBKDF2';
    }, 30);
});
