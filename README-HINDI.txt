AIKO — Setup guide (Hindi)

IMPORTANT:
- Yeh starter app hai. Is ZIP ko download karne se app apne-aap live/AI-connected nahi hoti.
- Real AI replies ke liye Node.js server aur internet hosting chahiye.
- API key ko browser/app ke code mein kabhi mat daalna.
- Tum under 18 ho: parent/guardian se setup, account, API key aur billing manage karwao. Unki permission ke bina paid API activate mat karo. API usage ka bill ChatGPT subscription se alag hota hai.

FILES:
- public/ : phone par dikhne wali app
- server.js : secure server-side AI connection
- .env.example : server environment settings
- aiko-art.jpg : tumhara diya hua character + newspaper background image

SERVER SETUP (parent/guardian ke saath):
1. Computer par Node.js install karo.
2. Is folder ko hosting/server par upload karo.
3. Terminal mein: npm install
4. .env.example ki copy bana kar .env naam do.
5. Parent/guardian server ke environment mein OPENAI_API_KEY set karein. Key kisi chat, screenshot, HTML, ya public repository mein share na karein.
6. npm start
7. HTTPS hosting par deploy karo. Public deployment se pehle access limits, privacy notice, cost limits, and moderation add karna zaroori hai.
8. Hosting ka HTTPS link phone Chrome mein kholo.

ANDROID HOME SCREEN:
1. Chrome mein deployed HTTPS app link kholo.
2. Upar right ⋮ menu dabao.
3. "Add to Home screen" ya "Install app" chuno.
4. "Install" / "Add" dabao.
5. Home screen par Aiko icon aa jayega.

CUSTOMIZATION:
Settings mein name, language, theme aur outfit idea save hota hai. Outfit idea abhi text preference hai; portrait ke actual kapde/baal badalne ke liye nayi edited image chahiye.
Chat history isi device/browser mein localStorage mein save hoti hai. Browser data clear karne par history mit sakti hai.
