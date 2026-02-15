 <!-- Ye Pattern Kyu Use Karte Hain? -->
1️⃣ Docker Layer Caching Ka Full Use

Docker har instruction ko ek layer banata hai.

Agar layer ka input change nahi hota → Docker usko cache se reuse karta hai.

Agar ek layer change hoti hai → uske baad wali sab layers rebuild hoti hain.

Optimization Ka Logic
Step 1

COPY package*.json ./

Sirf dependency files copy hoti hain.

Step 2

RUN npm install

Ye layer sirf package.json pe depend karti hai.

Agar package.json change nahi hua →
👉 npm install dubara nahi chalega.

Step 3

COPY . .

Ab baaki source code copy hota hai.

Agar sirf JS file change hui →
👉 sirf ye layer rebuild hogi
👉 npm install skip hoga

❓ Kya package.json 2 baar copy hota hai?

✔ Haan, technically overwrite hota hai
✔ Lekin koi issue nahi
✔ Npm install dubara nahi chalega
✔ Ye intentional best practice hai

🚀 Real Benefit
Situation	Without Optimization	With Optimization
Code change	npm install again	npm install skipped
Dependency change	npm install again	npm install again
Build speed	Slow	Fast ⚡
🧠 Professional Rule

✔ Stable files upar copy karo (package.json)
✔ Heavy commands (npm install) upar rakho
✔ Frequently changing code neeche copy karo

📌 One-Line Explanation
Hum package.json pehle copy karte hain taaki Docker caching ka use ho aur har code change pe npm install dubara na chale.