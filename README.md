🛡️ Cryptographic Hash Analyzer

<p align="center">
<img alt="HTML5" src="https://www.google.com/search?q=https://img.shields.io/badge/HTML5-E34F26%3Fstyle%3Dfor-the-badge%26logo%3Dhtml5%26logoColor%3Dwhite"/>
<img alt="CSS3" src="https://www.google.com/search?q=https://img.shields.io/badge/CSS3-1572B6%3Fstyle%3Dfor-the-badge%26logo%3Dcss3%26logoColor%3Dwhite"/>
<img alt="JavaScript" src="https://www.google.com/search?q=https://img.shields.io/badge/JavaScript-F7DF1E%3Fstyle%3Dfor-the-badge%26logo%3Djavascript%26logoColor%3Dblack"/>
<img alt="Tailwind CSS" src="https://www.google.com/search?q=https://img.shields.io/badge/Tailwind_CSS-38B2AC%3Fstyle%3Dfor-the-badge%26logo%3Dtailwind-css%26logoColor%3Dwhite"/>
<img alt="License" src="https://www.google.com/search?q=https://img.shields.io/badge/license-MIT-green%3Fstyle%3Dfor-the-badge"/>
</p>

<p align="center">
<strong>Analyze speed, security, and practical implications of cryptographic hashing algorithms.</strong>
</p>

📖 Overview

Cryptographic Hash Analyzer is an interactive web application designed to educate developers and security enthusiasts about the differences between various hashing algorithms.

It answers two critical questions in cybersecurity:

Data Integrity: Which algorithms are fast enough to verify files?

Password Storage: Why must we use slow algorithms for passwords?

✨ Features

⚡ Real-Time Benchmarking: Measure the exact execution time (in milliseconds) of MD5, SHA-1, SHA-256, and SHA-512 directly in your browser.

📊 Visual Charts: Dynamic bar charts visualize the speed difference between algorithms, highlighting why "faster" isn't always "better."

🐢 PBKDF2 Demo: An interactive demonstration of Password-Based Key Derivation Function 2. Adjust the "Iterations" slider to see how increasing computational cost secures passwords against brute-force attacks.

🛡️ Security Analysis: Instant feedback on which algorithms are considered "Secure," "Broken," or "Dangerous" for specific use cases.

📱 Responsive Design: Built with a modern, dark-mode UI using Tailwind CSS.

📸 Screenshots

(Replace these links with actual screenshots of your tool once you have them!)

Speed Benchmarking

PBKDF2 Password Demo





🚀 How to Run

This project is client-side only. You don't need to install Node.js, Python, or any backend server.

Clone the repository:

git clone [https://github.com/realsaleemahmed/Analysis-and-Comparison-of-Cryptographic-Hashing-Algorithms.git](https://github.com/realsaleemahmed/Analysis-and-Comparison-of-Cryptographic-Hashing-Algorithms.git)


Navigate to the folder:

cd Analysis-and-Comparison-of-Cryptographic-Hashing-Algorithms


Open the app:

Simply double-click index.html to open it in your web browser.

🧠 Educational Concepts

1. Speed vs. Security

For file verification, we want speed (SHA-256). For passwords, speed is a vulnerability. This tool demonstrates that MD5 is blazingly fast (bad for passwords), while PBKDF2 can be tuned to be intentionally slow (good for passwords).

2. Collision Resistance

MD5 & SHA-1: Considered broken. Researchers have generated different files that produce the same hash.

SHA-256: The current industry standard for data integrity.

3. Work Factors

The PBKDF2 demo allows you to increase the "iterations" (work factor). You will feel the browser pause as it computes the hash, simulating the effort an attacker would need to spend on a single guess.

🛠️ Tech Stack

Frontend: HTML5, CSS3

Styling: Tailwind CSS (via CDN)

Logic: Vanilla JavaScript (ES6+)

Cryptography: CryptoJS Library

📄 License

This project is open source and available under the MIT License.

<p align="center">
Made with ❤️ for Cybersecurity Education
</p>
