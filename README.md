# Beginner-Friendly Fake News Awareness Detector Website

An interactive, responsive, and educational web application designed for Computer Science first-year students and instructors. This project includes a production-ready **React SPA (Single Page Application) frontend** that runs live, as well as a fully documented **Python Flask version** that can be easily set up in VS Code or deployed to free production hosts like Render and GitHub Pages.

---

## 📌 Project Metadata
* **Project Name:** Fake News Awareness Detector
* **Target Domain:** Digital Media Literacy & Educational Awareness
* **Tech Stack (Live Preview):** React 19, TypeScript, Vite, Tailwind CSS, Lucide Icons, Motion Animations
* **Tech Stack (Local & Tutorial):** Python 3, Flask Micro-Framework, HTML5, CSS3, Vanilla JavaScript, AJAX
* **Target Level:** Beginner (First-Year Computer Science Engineering Mini-Project)

---

## 📁 Project Directory Structures

### 1. React Web Application (Live Workspace)
```font
/
├── index.html              # Frontend entry HTML template
├── package.json            # Configuration and active Node dependencies
├── metadata.json           # Application descriptions & browser frame privileges
├── vite.config.ts          # Vite engine variables & compilation rules
├── tsconfig.json           # TypeScript compilation strictness
└── src/
    ├── main.tsx            # Initial mounting execution node
    ├── index.css           # Global Tailwind rules & custom font imports
    ├── types.ts            # Structured data definitions
    ├── App.tsx             # Tab co-ordinator and state master hub
    ├── data/
    │   └── flaskCode.ts    # Database containing Flask files, comments & Viva cards
    └── components/
        ├── Detector.tsx    # Live scanning board & customizable keywords
        ├── CodeAcademy.tsx # Visual interactive Flask classroom code viewer
        ├── Documentation.tsx # Academic reports & Viva Flashcards
        └── AboutContact.tsx # About, FAQs, How it Works, and Contact Info
```

### 2. Flask Web Application (Local Execution Package)
```font
fake-news-detector/
│
├── app.py                  # Python backend application entry point
│
├── templates/              # HTML documents are stored here (required)
│   └── index.html          # Web page structural layout
│
└── static/                 # Static asset folders (required)
    ├── style.css           # Styling rules & dark mode variables
    └── script.js           # AJAX Fetch routines & interactive logic
```

---

## 💡 System Objectives & Working Principle
1. **Lowercase Transformation:** User-input headlines are parsed and cast to lowercase strings, guaranteeing that casing strategies (e.g. `SHOCKING` vs `shocking`) do not bypass detection.
2. **Conditional Pattern Scanning:** The text is scanned for matching clickbait words from our dictionary (`shocking`, `unbelievable`, `click here`, `urgent`, `breaking`, `secret`, `viral`, `must watch`, `100% true`, `exclusive`).
3. **Asynchronous Reporting:** Employs AJAX calls (using modern standard `fetch()`) so reports are generated smoothly without page refreshes.
4. **Resiliency:** If Python is offline, the client-side JavaScript initiates a local comparison fallback, preserving usability on static environments like GitHub Pages.

---

## 🚀 Step-by-Step Local Deployment (VS Code Guide)

### Milestone 1: Install Python
1. Download **Python 3.10+** from [python.org/downloads](https://www.python.org/downloads/).
2. **Crucial:** During installation on Windows, ensure you check the box that says **"Add Python to PATH"**. This enables running Python directly from your system command prompt.

### Milestone 2: Setting up files inside VS Code
1. Open **Visual Studio Code (VS Code)**.
2. Select **File > Open Folder**, create a blank directory named `fake-news-detector` and open it.
3. Build the files matching the **Flask Web Application structure** shown above:
   * Create `app.py` in the root folder.
   * Create a folder named `templates`, and inside it create `index.html`.
   * Create a folder named `static`, and inside it create `style.css` and `script.js`.
4. Copy the complete commented codes from the **"Interactive Code Academy"** tab in our React preview and paste them into their respective files inside VS Code.

### Milestone 3: Running the local webserver
1. Open the built-in terminal in VS Code: **Terminal > New Terminal** (or press `` Ctrl + ` ``).
2. Install the Flask package by executing:
   ```bash
   pip install flask
   ```
3. Boot up your Python server process:
   ```bash
   python app.py
   ```
4. You should see terminal output saying: `* Running on http://127.0.0.1:5000/`.
5. Open your browser and navigate to **`http://127.0.0.1:5000/`** to test your completed application locally!

---

## 🌐 Deploying Online (For Free)

### Option A: Render.com (Full-Stack Backend + Frontend)
1. Commit your local files and push them to a **GitHub repository**.
2. Visit [Render.com](https://render.com/) and register for a free account.
3. Click **New + > Web Service**.
4. Link your GitHub account and select your news detector repository.
5. Configure these variables on the deployment screen:
   * **Language:** `Python`
   * **Build Command:** `pip install -r requirements.txt` (or simply `pip install flask gunicorn`)
   * **Start Command:** `gunicorn app:app`
6. Click **Deploy**. Within 2-3 minutes, Render will generate a live HTTPS link for your web server!

### Option B: GitHub Pages (Static Frontend-Only)
If you do not want to manage a Python host, this application is fully compatible with GitHub Pages:
1. Create a public repository on GitHub and upload your `index.html`, `static/style.css`, and `static/script.js` files.
2. Go to **Settings > Pages**.
3. Under "Build and deployment", select the **main branch** and click **Save**.
4. Your page is now hosted free at `https://<your-username>.github.io/<repo-name>/`.
5. *Note:* Since there is no Python backend running on GitHub Pages, the script automatically triggers its local browser comparison engine, maintaining 100% feature parity!

---

## 🎓 Oral Viva-Voce Interview Preparation Q&A

Here are the top three critical concepts professors frequently test first-year students on during project defense:

1. **Q: What is Flask and why was it chosen over other frameworks?**
   * *A:* Flask is a Python-based micro-framework. It is exceptionally lightweight, simple, and requires very little boilerplate code compared to Django, making it the perfect tool for beginners learning client-server architectures.
2. **Q: Why does the Javascript use `event.preventDefault()`?**
   * *A:* In default HTML, submitting a form refreshes the entire web browser window. We use `event.preventDefault()` to stop that automatic reload. This allows us to make an asynchronous background request (`fetch()`) to our Python backend, resulting in a smooth, seamless Single-Page Application user experience.
3. **Q: How does this program ensure case-insensitivity during matches?**
   * *A:* Both the user headline input and the predefined keywords list are transformed into lowercase strings using Python's `.lower()` (and JavaScript's `.toLowerCase()`) before evaluating matches. This ensures that capitalized shock words (e.g. "SHOCKING SECRET") are still successfully detected.

---

## 📄 License
This educational mini-project is distributed under the **MIT License**. You are free to modify, expand, and utilize the code for academic and personal applications.

*"Stop clickbait, verify claims, share responsibly."*
