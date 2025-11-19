const hashButton = document.getElementById('hashButton');
const resultsArea = document.getElementById('resultsArea');
const chartArea = document.getElementById('chartArea');
const chartContainer = document.getElementById('chartContainer');

hashButton.addEventListener('click', () => {
    const input = document.getElementById('inputText').value;
    resultsArea.innerHTML = ''; // Clear old results
    chartContainer.innerHTML = ''; // Clear old chart
    chartArea.classList.add('hidden'); // Hide chart

    const algorithms = [
        { id: 'md5', name: 'MD5', func: CryptoJS.MD5, checkbox: document.getElementById('check-md5') },
        { id: 'sha1', name: 'SHA-1', func: CryptoJS.SHA1, checkbox: document.getElementById('check-sha1') },
        { id: 'sha256', name: 'SHA-256', func: CryptoJS.SHA256, checkbox: document.getElementById('check-sha256') },
        { id: 'sha512', name: 'SHA-512', func: CryptoJS.SHA512, checkbox: document.getElementById('check-sha512') }
    ];

    const securityAnalysis = {
        'MD5': { 
            level: 'DANGEROUS', 
            color: 'red', 
            text: 'Broken algorithm. Prone to collisions. Do NOT use for passwords or data integrity. For educational use only.' 
        },
        'SHA-1': { 
            level: 'INSECURE', 
            color: 'yellow', 
            text: 'Considered insecure. Collisions have been demonstrated. Being phased out. Do not use for new applications.' 
        },
        'SHA-256': { 
            level: 'SECURE', 
            color: 'green', 
            text: 'Currently secure standard. Good for data integrity and as a building block. Still too fast for raw password storage (use PBKDF2).' 
        },
        'SHA-512': { 
            level: 'SECURE', 
            color: 'green', 
            text: 'Currently secure standard, often faster than SHA-256 on 64-bit systems. Still too fast for raw password storage.' 
        }
    };
    
    if (input.length === 0) {
        resultsArea.innerHTML = `<div class="bg-yellow-800 text-yellow-100 p-4 rounded-lg shadow-lg">Please enter some data to hash.</div>`;
        return;
    }

    let benchmarkResults = [];

    algorithms.forEach(algo => {
        if (!algo.checkbox.checked) return;

        // --- BENCHMARK START ---
        const startTime = performance.now();
        const hash = algo.func(input).toString(CryptoJS.enc.Hex);
        const endTime = performance.now();
        // --- BENCHMARK END ---

        const timeTaken = (endTime - startTime);
        benchmarkResults.push({ name: algo.name, time: timeTaken });

        const analysis = securityAnalysis[algo.name];

        const resultCard = `
            <div class="bg-gray-800 p-6 rounded-lg shadow-xl border-l-4 border-${analysis.color}-500">
                <div class="flex justify-between items-center mb-3">
                    <h2 class="text-2xl font-bold text-${analysis.color}-400">${algo.name}</h2>
                    <span class="text-lg font-mono text-gray-300">${timeTaken.toFixed(4)} ms</span>
                </div>
                
                <div class="mb-4">
                    <label class="block text-xs font-medium text-gray-400 mb-1">Resulting Hash:</label>
                    <textarea readonly class="w-full p-2 text-sm rounded-md bg-gray-700 text-gray-200 font-mono break-all border border-gray-600" rows="3">${hash}</textarea>
                </div>
                
                <div>
                    <h4 class="font-semibold text-${analysis.color}-400">Security Analysis: <span class="text-${analysis.color}-300">${analysis.level}</span></h4>
                    <p class="text-gray-300 text-sm mt-1">${analysis.text}</p>
                </div>
            </div>
        `;
        resultsArea.innerHTML += resultCard;
    });

    // --- Render Bar Chart ---
    if (benchmarkResults.length > 0) {
        chartArea.classList.remove('hidden');
        
        // Find the max time to scale the bars (relative scaling)
        // Add a small constant to maxTime to prevent division by zero and make very small times visible
        const maxTime = Math.max(...benchmarkResults.map(r => r.time)) + 0.0001; 
        
        benchmarkResults
            .sort((a, b) => a.time - b.time) // Sort fastest to slowest
            .forEach(result => {
                const barWidth = (result.time / maxTime) * 100;
                
                // --- FIX: Create a new row structure to fix text cutoff ---
                const row = document.createElement('div');
                row.className = 'grid grid-cols-12 items-center gap-2 text-sm';
                
                // Label (Algorithm Name)
                const label = document.createElement('span');
                label.className = 'col-span-2 text-right font-medium text-gray-300';
                label.textContent = result.name;
                row.appendChild(label);
                
                // Bar container
                const barContainer = document.createElement('div');
                barContainer.className = 'col-span-8 bg-gray-700 rounded-md overflow-hidden';
                
                const bar = document.createElement('div');
                bar.className = 'chart-bar bg-indigo-500';
                
                setTimeout(() => {
                    // Min width 1% so it's always visible
                    bar.style.width = `${Math.max(barWidth, 1)}%`; 
                }, 100);
                
                barContainer.appendChild(bar);
                row.appendChild(barContainer);

                // Time text
                const timeLabel = document.createElement('span');
                timeLabel.className = 'col-span-2 text-left font-mono text-gray-300';
                timeLabel.textContent = `${result.time.toFixed(4)} ms`;
                row.appendChild(timeLabel);

                chartContainer.appendChild(row);
            });
    }
});

// --- NEW: PBKDF2 Demo Logic ---
const pbkdf2Button = document.getElementById('pbkdf2Button');
const pbkdf2Password = document.getElementById('pbkdf2Password');
const pbkdf2ResultDiv = document.getElementById('pbkdf2Result');
const pbkdf2Slider = document.getElementById('pbkdf2Iterations');
const pbkdf2Label = document.getElementById('pbkdf2IterationsLabel');

// Update label on slider change
pbkdf2Slider.addEventListener('input', () => {
    pbkdf2Label.textContent = parseInt(pbkdf2Slider.value, 10).toLocaleString();
});

pbkdf2Button.addEventListener('click', () => {
    const password = pbkdf2Password.value;
    const iterations = parseInt(pbkdf2Slider.value, 10);

    if (password.length === 0) {
        pbkdf2ResultDiv.innerHTML = `<p class="font-medium text-yellow-300">Please enter a password to hash.</p>`;
        pbkdf2ResultDiv.classList.remove('hidden');
        return;
    }

    pbkdf2ResultDiv.innerHTML = `<p class="font-medium text-gray-300">Hashing with ${iterations.toLocaleString()} iterations... This may take a moment...</p>`;
    pbkdf2ResultDiv.classList.remove('hidden');
    pbkdf2Button.disabled = true;
    pbkdf2Button.textContent = 'Hashing...';

    // Use setTimeout to allow the UI to update *before* the synchronous,
    // heavy computation begins. This is critical.
    setTimeout(() => {
        try {
            const startTime = performance.now();
            
            // Generate a random salt for each hash (as you should!)
            const salt = CryptoJS.lib.WordArray.random(128 / 8); 
            
            // PBKDF2 is synchronous in CryptoJS
            const hash = CryptoJS.PBKDF2(password, salt, {
                keySize: 512 / 32, // 512-bit key
                iterations: iterations
            });

            const endTime = performance.now();
            const timeTaken = (endTime - startTime).toFixed(2);

            pbkdf2ResultDiv.innerHTML = `
                <p class="font-medium text-gray-400 text-xs mb-1">Result (Iterations: ${iterations.toLocaleString()}, took ${timeTaken} ms):</spp>
                <p class="font-mono text-green-300 break-all text-sm">${hash.toString(CryptoJS.enc.Hex)}</p>
                <p class="font-medium text-gray-400 text-xs mt-2 mb-1">Salt (Randomly Generated):</p>
                <p class="font-mono text-gray-400 break-all text-sm">${salt.toString(CryptoJS.enc.Hex)}</p>
                
                <p class="text-gray-300 text-sm mt-3">
                    Notice how this took <strong class="text-white">${timeTaken} ms</strong>. Now try it with 300,000 iterations!
                </p>
            `;
        } catch (err) {
            console.error(err);
            pbkdf2ResultDiv.innerHTML = `<p class="font-medium text-red-400">Error hashing password.</p>`;
        }
        
        pbkdf2Button.disabled = false;
        pbkdf2Button.textContent = 'Hash with PBKDF2';

    }, 0); // A timeout of 0 yields to the main thread immediately.
});