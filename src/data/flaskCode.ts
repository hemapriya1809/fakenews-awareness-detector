import { CodeFile, VivaQuestion } from '../types';

export const suspiciousKeywords: string[] = [
  'shocking',
  'unbelievable',
  'click here',
  'urgent',
  'breaking',
  'secret',
  'viral',
  'must watch',
  '100% true',
  'exclusive'
];

export const flaskProjectFiles: CodeFile[] = [
  {
    name: 'app.py',
    path: 'app.py',
    language: 'python',
    description: 'The Flask Python Backend. It manages server requests, processes headlines by checking them against suspicious keywords, and returns the analysis results.',
    content: `from flask import Flask, render_template, request, jsonify

# Create a Flask application instance. '__name__' helps Flask locate resources.
app = Flask(__name__)

# Predefined list of suspicious keywords that often appear in clickbait or fake news.
SUSPICIOUS_KEYWORDS = [
    "shocking", "unbelievable", "click here", "urgent", "breaking",
    "secret", "viral", "must watch", "100% true", "exclusive"
]

@app.route("/")
def home():
    """
    Route for the home page.
    When a user visits http://127.0.0.1:5000/, Flask calls this function
    and renders the 'index.html' template.
    """
    return render_template("index.html")

@app.route("/check", methods=["POST"])
def check_headline():
    """
    API endpoint to check a news headline.
    Accepts JSON data from the browser, processes the text, 
    and returns a JSON response containing the matching keywords.
    """
    # Parse the incoming JSON data from the request
    data = request.get_json() or {}
    headline = data.get("headline", "").strip()
    
    # 1. Convert the headline to lower case for case-insensitive comparison
    headline_lower = headline.lower()
    
    # 2. Compare with the suspicious keyword list and find matches
    detected = []
    for keyword in SUSPICIOUS_KEYWORDS:
        if keyword in headline_lower:
            detected.append(keyword)
            
    # 3. Determine if the news is suspicious (found at least 1 keyword)
    is_suspicious = len(detected) > 0
    
    # 4. Formulate appropriate message and advice
    if is_suspicious:
        message = "WARNING: Suspicious keywords detected in this headline!"
        advice = "This headline uses high-excitement or clickbait phrasing common in unverified news. We strongly advise checking verified, reputable sources before sharing or believing it."
    else:
        message = "No suspicious keywords detected."
        advice = "While no common clickbait keywords were found, remember that fake news can take many forms. Always double-check facts with trusted, non-partisan news outlets."
        
    # Return results as a JSON response to the frontend
    return jsonify({
        "headline": headline,
        "is_suspicious": is_suspicious,
        "detected_keywords": detected,
        "message": message,
        "advice": advice
    })

# This condition ensures the server only runs if this file is executed directly.
if __name__ == "__main__":
    app.run(debug=True, port=5000)
`,
    explanations: [
      { lineNum: 1, code: 'from flask import Flask, render_template, request, jsonify', explanation: 'Imports the Flask framework and essential modules: Flask (main class), render_template (renders HTML files), request (handles user inputs), and jsonify (sends clean JSON data back to Javascript).' },
      { lineNum: 3, code: 'app = Flask(__name__)', explanation: 'Creates an instance of the Flask application class. "__name__" is a special variable in Python that tells Flask where to look for templates and static files.' },
      { lineNum: 5, code: 'SUSPICIOUS_KEYWORDS = [...]', explanation: 'Creates a list of strings containing common sensationalist keywords. Our backend will scan headlines to see if any of these words exist inside them.' },
      { lineNum: 11, code: '@app.route("/")', explanation: 'A Flask decorator that binds a URL path to a Python function. Here, it tells Flask to trigger the home() function whenever a user visits the main page "/" (root).' },
      { lineNum: 12, code: 'def home():', explanation: 'Defines the function named "home" that runs when someone loads the website.' },
      { lineNum: 18, code: 'return render_template("index.html")', explanation: 'Instructs Flask to search inside the "templates" folder for "index.html", process it, and deliver it as a webpage to the user\'s browser.' },
      { lineNum: 20, code: '@app.route("/check", methods=["POST"])', explanation: 'Defines an API route "/check" that only listens to HTTP POST requests. POST requests are used when submitting data, such as our headline text.' },
      { lineNum: 21, code: 'def check_headline():', explanation: 'Defines the core logical function to analyze headlines.' },
      { lineNum: 27, code: 'data = request.get_json() or {}', explanation: 'Retrieves the raw JSON payload sent by the JavaScript AJAX request from the browser. If no data is sent, it defaults to an empty dictionary {} to prevent errors.' },
      { lineNum: 28, code: 'headline = data.get("headline", "").strip()', explanation: 'Extracts the text labeled "headline" from our JSON data, defaulting to an empty string if missing, and strips any trailing spaces with .strip().' },
      { lineNum: 31, code: 'headline_lower = headline.lower()', explanation: 'Converts the entire headline to lowercase. This is crucial so that words like "SHOCKING" or "Shocking" still match our lowercase list.' },
      { lineNum: 34, code: 'detected = []', explanation: 'Creates an empty list "detected" to store any matching clickbait words found in the user\'s headline.' },
      { lineNum: 35, code: 'for keyword in SUSPICIOUS_KEYWORDS:', explanation: 'Initiates a "for loop" that iterates through every suspicious keyword in our predefined list, one by one.' },
      { lineNum: 36, code: 'if keyword in headline_lower:', explanation: 'Uses Python\'s "in" operator to check if the current keyword is present as a substring inside the lowercased headline.' },
      { lineNum: 37, code: 'detected.append(keyword)', explanation: 'If the keyword is found, it is added ("appended") to the list of detected suspicious keywords.' },
      { lineNum: 40, code: 'is_suspicious = len(detected) > 0', explanation: 'Computes a boolean (True/False). If the length of the "detected" list is greater than 0, then is_suspicious is True; otherwise, it is False.' },
      { lineNum: 43, code: 'if is_suspicious:', explanation: 'Conditional block. If is_suspicious is True, we set up warning messages.' },
      { lineNum: 44, code: 'message = "WARNING: Suspicious keywords detected..."', explanation: 'Sets a high-priority warning banner text to show the user.' },
      { lineNum: 45, code: 'advice = "This headline uses high-excitement..."', explanation: 'Provides concrete educational guidance advising the user to verify before sharing.' },
      { lineNum: 46, code: 'else:', explanation: 'The "else" branch runs if is_suspicious is False (no keywords were detected).' },
      { lineNum: 51, code: 'return jsonify({ ... })', explanation: 'Packages our results (headline, matches, warning level, custom advice) into a JSON object and responds back to the browser\'s JavaScript.' },
      { lineNum: 60, code: 'if __name__ == "__main__":', explanation: 'A Python standard idiom. It ensures the built-in development web server is only launched when app.py is executed directly, not imported.' },
      { lineNum: 61, code: 'app.run(debug=True, port=5000)', explanation: 'Starts the Flask local development server. "debug=True" is extremely helpful because it auto-reloads the server when code is edited, and shows errors in the terminal.' }
    ]
  },
  {
    name: 'templates/index.html',
    path: 'templates/index.html',
    language: 'html',
    description: 'The webpage markup. It structures all elements on our screen—the form, results panel, FAQ, Dark mode switch, and descriptive panels.',
    content: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Fake News Awareness Detector</title>
    <!-- Import Google Fonts for a modern, elegant design -->
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
    <!-- Link our custom CSS stylesheet -->
    <link rel="stylesheet" href="/static/style.css">
</head>
<body>
    <div class="container">
        <!-- Header area with title and theme toggle -->
        <header>
            <div class="logo-area">
                <span class="logo-icon">🔍</span>
                <h1>Fake News Awareness Detector</h1>
            </div>
            <button id="theme-toggle" class="theme-btn" aria-label="Toggle dark mode">🌙 Dark Mode</button>
        </header>

        <!-- Main Description -->
        <section class="intro-card">
            <p><strong>Disclaimer:</strong> This is an <strong>educational awareness tool</strong> designed to identify common sensationalist clickbait keywords. It does <em>not</em> check live databases or search engines to determine whether news is factual or false. Always verify news using trusted, professional journalism.</p>
        </section>

        <!-- Detector Section -->
        <main class="detector-box">
            <h2>Analyze a Headline</h2>
            <p class="subtitle">Enter a news headline below to scan for suspicious clickbait phrases.</p>
            
            <form id="detector-form">
                <div class="textarea-wrapper">
                    <textarea 
                        id="headline-input" 
                        placeholder="Type or paste a sensational news headline here... (e.g., 'SHOCKING SECRET: You won't believe what happened next!')" 
                        maxlength="300"
                        required></textarea>
                    <!-- Character counter -->
                    <span id="char-counter">0 / 300 characters</span>
                </div>

                <div class="button-group">
                    <button type="submit" id="submit-btn">⚡ Scan Headline</button>
                    <button type="button" id="clear-btn" class="secondary-btn">🧹 Clear</button>
                </div>
            </form>

            <!-- Loading Spinner -->
            <div id="loader" class="loader-hidden">
                <div class="spinner"></div>
                <p>Analyzing headline patterns...</p>
            </div>

            <!-- Result Section -->
            <div id="result-box" class="result-hidden">
                <div id="result-header">
                    <span id="result-icon">⚠️</span>
                    <h3 id="result-title">Analysis Result</h3>
                </div>
                <p id="result-message"></p>
                
                <div id="keyword-list-wrapper">
                    <p><strong>Detected Suspicious Keywords:</strong></p>
                    <div id="keyword-tags"></div>
                </div>

                <div class="advice-card">
                    <p id="result-advice"></p>
                </div>

                <button id="copy-btn" class="copy-btn">📋 Copy Result Info</button>
            </div>
        </main>

        <!-- How It Works Section -->
        <section class="info-grid">
            <div class="info-card">
                <h3>🛠️ How It Works</h3>
                <p>Our detector analyzes headlines in three straightforward steps:</p>
                <ol>
                    <li><strong>Standardization:</strong> It converts the entire text to lowercase so capitalization (e.g. "breaking" vs "BREAKING") does not escape detection.</li>
                    <li><strong>Pattern Matching:</strong> It scans the string to see if any of our predefined clickbait words (like <em>shocking</em> or <em>100% true</em>) are present.</li>
                    <li><strong>Reminders:</strong> It immediately compiles an awareness report, explaining what keywords were triggered and reminding you of reliable fact-checking principles.</li>
                </ol>
            </div>

            <div class="info-card">
                <h3>💡 Why Clickbait Matters</h3>
                <p>Sensationalist language is specifically engineered to bypass your logical filters by triggering strong emotions like anger, shock, fear, or intense curiosity. Once emotional, users are significantly more likely to share links without reading the article first, driving the rapid spread of misinformation.</p>
            </div>
        </section>

        <!-- FAQ Section -->
        <section class="faq-section">
            <h2>Frequently Asked Questions</h2>
            <div class="faq-item">
                <h4>Q: Does this website tell me if a story is literally true?</h4>
                <p><strong>A:</strong> No. This website is purely a word-pattern scanning tool. Accurate fact-checking requires cross-referencing claims with multiple trusted investigative news services, checking primary sources, and reading fully researched reports.</p>
            </div>
            <div class="faq-item">
                <h4>Q: Why do clickbait headlines exist?</h4>
                <p><strong>A:</strong> Clickbait headlines are written to capture web traffic. More clicks generate higher advertising revenues for the hosting website, regardless of the article's actual truth or quality.</p>
            </div>
        </section>

        <!-- Contact Section -->
        <section class="contact-section">
            <h3>📬 Feedback & Media Literacy</h3>
            <p>Are you an educator or student working on digital media literacy? Reach out or share this awareness page to help spread awareness about online safety.</p>
            <p class="email-text">Contact: <a href="mailto:literacy-project@example.com">literacy-project@example.com</a></p>
        </section>

        <!-- Footer -->
        <footer>
            <p>© 2026 Fake News Awareness Project. Designed for Computer Science Media Literacy Studies.</p>
            <p class="footer-note">Remember: Think before you link!</p>
        </footer>
    </div>

    <!-- Script Import -->
    <script src="/static/script.js"></script>
</body>
</html>
`,
    explanations: [
      { lineNum: 1, code: '<!DOCTYPE html>', explanation: 'Declares that this document is an HTML5 file, notifying the web browser how to parse and display the layout.' },
      { lineNum: 2, code: '<html lang="en">', explanation: 'The root container of the webpage. The "lang" attribute tells search engines and screen readers that the page content is in English.' },
      { lineNum: 3, code: '<head>', explanation: 'Contains metadata about the webpage that does not display directly on the screen, such as fonts, style sheets, and browser tab title.' },
      { lineNum: 4, code: '<meta charset="UTF-8">', explanation: 'Sets the character encoding to UTF-8, which supports almost all written languages and special characters without encoding glitches.' },
      { lineNum: 5, code: '<meta name="viewport" ...>', explanation: 'Crucial for responsive design. It ensures the website resizes correctly on mobile phones, tablets, and desktop displays.' },
      { lineNum: 6, code: '<title>Fake News ...</title>', explanation: 'Defines the title text displayed in the browser tab or bookmark bar.' },
      { lineNum: 8, code: '<link href="https://fonts.googleapis..." rel="stylesheet">', explanation: 'Loads the premium, modern "Inter" sans-serif typeface from Google Fonts servers to elevate the typography.' },
      { lineNum: 10, code: '<link rel="stylesheet" href="/static/style.css">', explanation: 'Tells the browser to download and apply our custom CSS layout styles from the "/static/style.css" file path.' },
      { lineNum: 12, code: '<body>', explanation: 'The main body tag. Everything nested inside here represents visible content that users will see and interact with.' },
      { lineNum: 13, code: '<div class="container">', explanation: 'A wrapper block styled to center the website contents, restrict the maximum width, and provide aesthetic margin buffers.' },
      { lineNum: 15, code: '<header>', explanation: 'Semantic tag grouping our logo, main heading, and light/dark theme toggle button at the top of the viewport.' },
      { lineNum: 21, code: '<button id="theme-toggle" ...>', explanation: 'The interactive button to toggle between Light Mode and Dark Mode. It has a unique ID so JavaScript can easily target it.' },
      { lineNum: 25, code: '<section class="intro-card">', explanation: 'An elegant warning banner. Semantic "section" tags help organize different chunks of information.' },
      { lineNum: 26, code: '<p><strong>Disclaimer:</strong> ...', explanation: 'Highlights the fundamental objective: explaining that this is an awareness tool, preventing any misconception that we check live databases.' },
      { lineNum: 30, code: '<main class="detector-box">', explanation: 'The core functional hub of our app containing the text area form, the scan buttons, loader, and dynamic result boards.' },
      { lineNum: 35, code: '<form id="detector-form">', explanation: 'An HTML form element. Form submission automatically triggers JavaScript validation.' },
      { lineNum: 37, code: '<textarea id="headline-input" ...>', explanation: 'A multi-line text input field. Specifying "maxlength=300" prevents users from pasting massive texts, protecting server efficiency.' },
      { lineNum: 41, code: '<span id="char-counter">', explanation: 'A simple container that we will dynamically update with JavaScript to show the character length in real-time.' },
      { lineNum: 45, code: '<button type="submit" id="submit-btn">', explanation: 'The primary submit action button. When clicked, it submits the form.' },
      { lineNum: 46, code: '<button type="button" id="clear-btn" ...>', explanation: 'A auxiliary button to wipe the text area, reset character counters, and hide previous result panels.' },
      { lineNum: 51, code: '<div id="loader" class="loader-hidden">', explanation: 'A container containing a CSS spinner. It is hidden by default using the "loader-hidden" CSS class, and will only show while waiting for the server check.' },
      { lineNum: 57, code: '<div id="result-box" class="result-hidden">', explanation: 'The analysis report card. It remains hidden until an AJAX response is received from Flask, where we unhide it by editing classes.' },
      { lineNum: 75, code: '<section class="info-grid">', explanation: 'Uses CSS grid layout to display two beautiful educational columns on How it Works and Why Clickbait Matters side-by-side.' },
      { lineNum: 104, code: '<footer...', explanation: 'The bottom copyright bar displaying academic design credits and fact-checking warnings.' },
      { lineNum: 111, code: '<script src="/static/script.js">', explanation: 'Imports our interactive JavaScript logic right before closing the body, ensuring all HTML finishes loading before JS starts execution.' }
    ]
  },
  {
    name: 'static/style.css',
    path: 'static/style.css',
    language: 'css',
    description: 'The layout styling sheet. It implements high-contrast accessibility standards, responsive sizes, hover transitions, variables for Dark/Light mode, and a CSS loader spinner.',
    content: `/* 
   =========================================
   CSS variables for modern Light and Dark theme controls
   =========================================
*/
:root {
    --bg-color: #f3f4f6;          /* Soft light gray background */
    --card-bg: #ffffff;           /* Pure white card backgrounds */
    --text-primary: #111827;      /* Dark charcoal for main readability */
    --text-muted: #4b5563;        /* Slate gray for descriptions */
    --primary: #4f46e5;           /* Primary Indigo accent */
    --primary-hover: #4338ca;     /* Darker Indigo for buttons */
    --border-color: #e5e7eb;      /* Soft borders */
    --shadow: 0 4px 6px -1px rgba(0,0,0,0.05), 0 2px 4px -1px rgba(0,0,0,0.03);
    
    --success-bg: #ecfdf5;        /* Soft green */
    --success-border: #a7f3d0;
    --success-text: #065f46;
    
    --warning-bg: #fffbeb;        /* Soft yellow */
    --warning-border: #fde68a;
    --warning-text: #92400e;
    
    --transition-speed: 0.25s;    /* Standard hover speeds */
}

/* Class applied to the body to activate Dark Mode */
.dark-theme {
    --bg-color: #0f172a;          /* Deep space slate */
    --card-bg: #1e293b;           /* Rich midnight blue */
    --text-primary: #f8fafc;      /* Crisp off-white text */
    --text-muted: #cbd5e1;        /* Light gray descriptions */
    --primary: #6366f1;           /* Vivid Indigo */
    --primary-hover: #818cf8;
    --border-color: #334155;      /* Slate border */
    --shadow: 0 10px 15px -3px rgba(0,0,0,0.3);
    
    --success-bg: rgba(6, 95, 70, 0.2);
    --success-border: #059669;
    --success-text: #34d399;
    
    --warning-bg: rgba(146, 64, 14, 0.25);
    --warning-border: #d97706;
    --warning-text: #fbbf24;
}

/* 
   =========================================
   Global Resets & Typography
   =========================================
*/
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Inter', sans-serif;
    background-color: var(--bg-color);
    color: var(--text-primary);
    line-height: 1.6;
    transition: background-color var(--transition-speed) ease, color var(--transition-speed) ease;
    padding: 2rem 1rem;
}

.container {
    max-width: 800px;
    margin: 0 auto;
}

/* 
   =========================================
   Header Component
   =========================================
*/
header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 2rem;
    padding-bottom: 1rem;
    border-bottom: 1px solid var(--border-color);
}

.logo-area {
    display: flex;
    align-items: center;
    gap: 0.75rem;
}

.logo-icon {
    font-size: 1.75rem;
}

header h1 {
    font-size: 1.5rem;
    font-weight: 700;
    letter-spacing: -0.025em;
}

.theme-btn {
    background-color: var(--card-bg);
    border: 1px solid var(--border-color);
    color: var(--text-primary);
    padding: 0.5rem 1rem;
    border-radius: 9999px;
    font-weight: 500;
    font-size: 0.875rem;
    cursor: pointer;
    box-shadow: var(--shadow);
    transition: all var(--transition-speed) ease;
}

.theme-btn:hover {
    transform: translateY(-1px);
    border-color: var(--primary);
}

/* 
   =========================================
   Card Styling
   =========================================
*/
.intro-card, .detector-box, .info-card, .faq-section, .contact-section {
    background-color: var(--card-bg);
    border: 1px solid var(--border-color);
    border-radius: 12px;
    padding: 1.5rem;
    margin-bottom: 1.5rem;
    box-shadow: var(--shadow);
}

.intro-card {
    border-left: 4px solid var(--primary);
    font-size: 0.95rem;
    color: var(--text-muted);
}

/* 
   =========================================
   Detector Box & Input Form
   =========================================
*/
.detector-box h2 {
    font-size: 1.35rem;
    margin-bottom: 0.5rem;
}

.subtitle {
    font-size: 0.9rem;
    color: var(--text-muted);
    margin-bottom: 1.5rem;
}

.textarea-wrapper {
    position: relative;
    margin-bottom: 1.25rem;
}

textarea {
    width: 100%;
    min-height: 120px;
    padding: 1rem;
    background-color: var(--bg-color);
    border: 1px solid var(--border-color);
    border-radius: 8px;
    color: var(--text-primary);
    font-family: inherit;
    font-size: 1rem;
    resize: vertical;
    outline: none;
    transition: border-color var(--transition-speed) ease;
}

textarea:focus {
    border-color: var(--primary);
}

#char-counter {
    display: block;
    text-align: right;
    font-size: 0.75rem;
    color: var(--text-muted);
    margin-top: 0.25rem;
}

.button-group {
    display: flex;
    gap: 1rem;
}

button[type="submit"], .secondary-btn, .copy-btn {
    padding: 0.75rem 1.5rem;
    border-radius: 8px;
    font-weight: 600;
    cursor: pointer;
    transition: all var(--transition-speed) ease;
    font-size: 0.95rem;
}

button[type="submit"] {
    background-color: var(--primary);
    border: none;
    color: #ffffff;
    flex: 2;
}

button[type="submit"]:hover {
    background-color: var(--primary-hover);
}

.secondary-btn {
    background-color: transparent;
    border: 1px solid var(--border-color);
    color: var(--text-muted);
    flex: 1;
}

.secondary-btn:hover {
    background-color: var(--bg-color);
    color: var(--text-primary);
}

/* 
   =========================================
   CSS Loading Spinner
   =========================================
*/
#loader {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 1rem;
    margin: 2rem 0;
}

.loader-hidden {
    display: none !important;
}

.spinner {
    width: 40px;
    height: 40px;
    border: 4px solid var(--border-color);
    border-top: 4px solid var(--primary);
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
}

@keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
}

/* 
   =========================================
   Result Presentation
   =========================================
*/
#result-box {
    margin-top: 2rem;
    padding: 1.5rem;
    border-radius: 10px;
    border-width: 1px;
    border-style: solid;
    animation: fadeIn 0.35s ease;
}

.result-hidden {
    display: none !important;
}

/* Dynamic modifiers set by JS script */
.result-suspicious {
    background-color: var(--warning-bg);
    border-color: var(--warning-border);
    color: var(--warning-text);
}

.result-clear {
    background-color: var(--success-bg);
    border-color: var(--success-border);
    color: var(--success-text);
}

#result-header {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 0.75rem;
}

#result-icon {
    font-size: 1.5rem;
}

#result-title {
    font-size: 1.15rem;
    font-weight: 700;
}

#result-message {
    font-weight: 600;
    font-size: 1.05rem;
    margin-bottom: 1rem;
}

#keyword-list-wrapper {
    margin-bottom: 1rem;
}

#keyword-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-top: 0.5rem;
}

.keyword-tag {
    background-color: rgba(0,0,0,0.08);
    padding: 0.25rem 0.65rem;
    border-radius: 4px;
    font-size: 0.8rem;
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.05em;
}

.advice-card {
    background-color: rgba(255, 255, 255, 0.5);
    border: 1px solid rgba(0, 0, 0, 0.05);
    padding: 1rem;
    border-radius: 6px;
    font-size: 0.9rem;
    line-height: 1.5;
    margin-bottom: 1rem;
}

.copy-btn {
    background-color: rgba(0,0,0,0.05);
    border: 1px solid rgba(0,0,0,0.1);
    color: inherit;
    font-size: 0.85rem;
    padding: 0.5rem 1rem;
}

.copy-btn:hover {
    background-color: rgba(0,0,0,0.1);
}

/* 
   =========================================
   Grid & Section layouts
   =========================================
*/
.info-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.5rem;
}

@media (max-width: 640px) {
    .info-grid {
        grid-template-columns: 1fr;
    }
    .button-group {
        flex-direction: column;
    }
}

.info-card h3 {
    margin-bottom: 1rem;
}

.info-card ol {
    padding-left: 1.25rem;
}

.info-card li {
    margin-bottom: 0.5rem;
}

.faq-section h2 {
    margin-bottom: 1.5rem;
    border-bottom: 2px solid var(--border-color);
    padding-bottom: 0.5rem;
}

.faq-item {
    margin-bottom: 1.25rem;
}

.faq-item h4 {
    margin-bottom: 0.25rem;
    font-size: 1rem;
}

.contact-section h3 {
    margin-bottom: 0.5rem;
}

.email-text {
    font-size: 1rem;
    margin-top: 0.5rem;
}

.email-text a {
    color: var(--primary);
    text-decoration: none;
    font-weight: 500;
}

/* 
   =========================================
   Footer Component
   =========================================
*/
footer {
    text-align: center;
    color: var(--text-muted);
    font-size: 0.85rem;
    padding: 2rem 0;
    border-top: 1px solid var(--border-color);
}

.footer-note {
    font-weight: 500;
    margin-top: 0.25rem;
    color: var(--primary);
}

@keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
}
`,
    explanations: [
      { lineNum: 6, code: ':root', explanation: 'Defines the global CSS variables. These variables function like containers for styling values (like hex codes) that can be reused across the stylesheet, making color themes simple to maintain.' },
      { lineNum: 7, code: '--bg-color: #f3f4f6;', explanation: 'Creates a custom variable for the general background color, setting it to a soft light gray in Light Mode.' },
      { lineNum: 11, code: '--primary: #4f46e5;', explanation: 'Stores our Primary brand accent color (a modern indigo), which handles key focus elements, main action buttons, and links.' },
      { lineNum: 25, code: '.dark-theme', explanation: 'A CSS selector that targets the body element when the ".dark-theme" class is applied by JavaScript. It overrides the light variables with dark variables (e.g. converting backgrounds to dark slates and text to crisp off-whites).' },
      { lineNum: 44, code: '* { box-sizing: border-box; }', explanation: 'The universal CSS reset. Placing "border-box" on box-sizing ensures that any margins, borders, or paddings you specify are included inside the element\'s width, preventing sizing calculations from breaking layouts.' },
      { lineNum: 49, code: 'body', explanation: 'Sets global rules for the screen. Selects the Inter font, applies the transition speed variable so theme toggles fade smoothly instead of blinking, and adds padding boundaries around content.' },
      { lineNum: 58, code: 'transition: background-color ...', explanation: 'Creates a beautiful fade effect when swapping between light and dark themes, slowing down the color changes over 0.25 seconds.' },
      { lineNum: 62, code: '.container', explanation: 'Restricts the maximum width of the layout to 800px on desktop screens and uses "margin: 0 auto" to center it.' },
      { lineNum: 88, code: '.theme-btn:hover', explanation: 'Adds hover feedback when hovering over the dark mode button. It raises the button slightly using "translateY(-1px)" and tints the border to indigo.' },
      { lineNum: 107, code: '.intro-card', explanation: 'Binds a thick solid left-hand indigo border to the disclaimer text to establish strong visual structure and callouts.' },
      { lineNum: 136, code: 'textarea:focus', explanation: 'Illuminates the textarea outline to Indigo when clicked or tabbed into, highlighting the active cursor for visual accessibility.' },
      { lineNum: 147, code: '.button-group', explanation: 'Uses CSS Flexbox to position the Scan and Clear buttons side-by-side with a 1rem spacing gap.' },
      { lineNum: 161, code: 'button[type="submit"]', explanation: 'Gives our primary action button a high-priority solid indigo color with "flex: 2" to make it twice as wide as the secondary "Clear" button.' },
      { lineNum: 184, code: '.spinner', explanation: 'Draws a 40x40 circle using transparent borders except for a solid top indigo wedge, and applies a recurring 360-degree rotation animation.' },
      { lineNum: 191, code: '@keyframes spin', explanation: 'Defines the custom rotating motion path. It instructs our CSS renderer to spin elements 360 degrees infinitely.' },
      { lineNum: 205, code: '.result-suspicious', explanation: 'A helper class appended by JavaScript. It instantly styles the result card with light orange-yellow warnings, amber text, and matching borders when clickbait matches are found.' },
      { lineNum: 211, code: '.result-clear', explanation: 'A helper class appended by JavaScript. It applies a fresh green theme to denote a successful "no clickbait found" report.' },
      { lineNum: 236, code: '.keyword-tag', explanation: 'Styles individual suspicious word badges. It converts the matched string to UPPERCASE and adds wide spacing tracking to look professional.' },
      { lineNum: 254, code: '@media (max-width: 640px)', explanation: 'A CSS Media Query. When the user\'s screen width is narrower than 640px (like mobile phones), it wraps our columns into a single column vertical stack and stacks form buttons vertically for fat-finger usability.' }
    ]
  },
  {
    name: 'static/script.js',
    path: 'static/script.js',
    language: 'javascript',
    description: 'The interactive frontend logic. It listens to form submissions, makes AJAX POST requests to the Flask server, animates the UI loading state, updates the character counter, and handles dark mode toggles.',
    content: `document.addEventListener("DOMContentLoaded", () => {
    // 1. Grab references to all necessary HTML elements
    const form = document.getElementById("detector-form");
    const headlineInput = document.getElementById("headline-input");
    const charCounter = document.getElementById("char-counter");
    const submitBtn = document.getElementById("submit-btn");
    const clearBtn = document.getElementById("clear-btn");
    const loader = document.getElementById("loader");
    const resultBox = document.getElementById("result-box");
    const resultIcon = document.getElementById("result-icon");
    const resultMessage = document.getElementById("result-message");
    const keywordListWrapper = document.getElementById("keyword-list-wrapper");
    const keywordTags = document.getElementById("keyword-tags");
    const resultAdvice = document.getElementById("result-advice");
    const copyBtn = document.getElementById("copy-btn");
    const themeToggle = document.getElementById("theme-toggle");

    // Predefined keywords (kept in frontend for quick, clean fallbacks/display)
    const SUSPICIOUS_KEYWORDS = [
        "shocking", "unbelievable", "click here", "urgent", "breaking",
        "secret", "viral", "must watch", "100% true", "exclusive"
    ];

    // Global variable to store current analysis report for easy copying
    let currentReport = null;

    /*
       =========================================
       Character Counter Feature
       =========================================
    */
    headlineInput.addEventListener("input", () => {
        const currentLength = headlineInput.value.length;
        charCounter.textContent = \`\${currentLength} / 300 characters\`;
        
        // Highlight in red if they reach the absolute maximum size limit
        if (currentLength >= 300) {
            charCounter.style.color = "#dc2626"; // red
        } else {
            charCounter.style.color = "var(--text-muted)";
        }
    });

    /*
       =========================================
       Form Submission & Analysis (AJAX flow)
       =========================================
    */
    form.addEventListener("submit", async (event) => {
        // Prevent default browser form submission (prevents page reloading)
        event.preventDefault();

        const headlineText = headlineInput.value.trim();
        if (!headlineText) return;

        // Hide old results and show the loader with loading state
        resultBox.classList.add("result-hidden");
        loader.classList.remove("loader-hidden");
        submitBtn.disabled = true;

        try {
            // Send an asynchronous POST request to our Flask backend API
            const response = await fetch("/check", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ headline: headlineText })
            });

            if (!response.ok) {
                throw new Error("Server responded with an error");
            }

            // Retrieve and parse JSON payload returned from Python
            const data = await response.json();
            currentReport = data;

            // Wait 800ms intentionally to show the loading animation for design purposes
            setTimeout(() => {
                displayResults(data);
            }, 800);

        } catch (error) {
            console.error("Fetch error:", error);
            // Fallback check directly in JavaScript if Flask server is not responding (useful for static GitHub Pages hosting!)
            setTimeout(() => {
                performLocalFallbackCheck(headlineText);
            }, 800);
        }
    });

    /*
       =========================================
       Render Results onto the screen
       =========================================
    */
    function displayResults(data) {
        // Hide loader and enable submit button
        loader.classList.add("loader-hidden");
        submitBtn.disabled = false;

        // Remove old result styling classes
        resultBox.className = ""; 
        resultBox.classList.remove("result-hidden");

        if (data.is_suspicious) {
            // Apply Warning Styling
            resultBox.classList.add("result-suspicious");
            resultIcon.textContent = "⚠️";
            resultMessage.textContent = data.message;
            resultAdvice.textContent = data.advice;

            // Render matched clickbait tags
            keywordListWrapper.style.display = "block";
            keywordTags.innerHTML = "";
            data.detected_keywords.forEach(keyword => {
                const tag = document.createElement("span");
                tag.className = "keyword-tag";
                tag.textContent = keyword;
                keywordTags.appendChild(tag);
            });
        } else {
            // Apply Success/Clear Styling
            resultBox.classList.add("result-clear");
            resultIcon.textContent = "✅";
            resultMessage.textContent = data.message;
            resultAdvice.textContent = data.advice;

            // Hide keyword list wrapper since there are no keywords to show
            keywordListWrapper.style.display = "none";
            keywordTags.innerHTML = "";
        }
    }

    /*
       =========================================
       Frontend Fallback Checker
       (Ensures page is fully functional on GitHub Pages!)
       =========================================
    */
    function performLocalFallbackCheck(headline) {
        const headlineLower = headline.toLowerCase();
        const detected = [];

        SUSPICIOUS_KEYWORDS.forEach(keyword => {
            if (headlineLower.includes(keyword)) {
                detected.append ? detected.push(keyword) : detected.push(keyword);
            }
        });

        const isSuspicious = detected.length > 0;
        let message = "";
        let advice = "";

        if (isSuspicious) {
            message = "WARNING: Suspicious keywords detected in this headline! (Local Scan)";
            advice = "This headline uses emotional trigger words common in sensationalist reporting. Double-check facts on verified news databases.";
        } else {
            message = "No suspicious keywords detected. (Local Scan)";
            advice = "Even without typical trigger words, fake news can look highly realistic. Use trusted sources to confirm key details.";
        }

        currentReport = {
            headline,
            is_suspicious: isSuspicious,
            detected_keywords: detected,
            message,
            advice
        };

        displayResults(currentReport);
    }

    /*
       =========================================
       Wipe / Reset Button
       =========================================
    */
    clearBtn.addEventListener("click", () => {
        headlineInput.value = "";
        charCounter.textContent = "0 / 300 characters";
        charCounter.style.color = "var(--text-muted)";
        resultBox.classList.add("result-hidden");
        loader.classList.add("loader-hidden");
        submitBtn.disabled = false;
        currentReport = null;
    });

    /*
       =========================================
       Copy Results to Clipboard
       =========================================
    */
    copyBtn.addEventListener("click", () => {
        if (!currentReport) return;

        const summaryText = \`=== NEWS HEADLINE AWARENESS REPORT ===
Headline: "\${currentReport.headline}"
Result: \${currentReport.message}
Keywords Flagged: \${currentReport.detected_keywords && currentReport.detected_keywords.length > 0 ? currentReport.detected_keywords.join(", ") : "None"}
Advice: \${currentReport.advice}
======================================\`;

        navigator.clipboard.writeText(summaryText)
            .then(() => {
                const originalText = copyBtn.textContent;
                copyBtn.textContent = "✅ Copied to Clipboard!";
                setTimeout(() => {
                    copyBtn.textContent = originalText;
                }, 2000);
            })
            .catch(err => {
                console.error("Clipboard copy failed: ", err);
            });
    });

    /*
       =========================================
       Dark / Light Mode Toggle
       =========================================
    */
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark-theme");
        
        // Update the button icon text dynamically based on the state
        if (document.body.classList.contains("dark-theme")) {
            themeToggle.textContent = "☀️ Light Mode";
            localStorage.setItem("theme", "dark");
        } else {
            themeToggle.textContent = "🌙 Dark Mode";
            localStorage.setItem("theme", "light");
        }
    });

    // Check localStorage on load to preserve dark mode settings
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
        document.body.classList.add("dark-theme");
        themeToggle.textContent = "☀️ Light Mode";
    }
});
`,
    explanations: [
      { lineNum: 1, code: 'document.addEventListener("DOMContentLoaded", ...)', explanation: 'An event listener that triggers once the HTML parser fully loads the page. This prevents Javascript from running prematurely before page tags exist.' },
      { lineNum: 3, code: 'const form = document.getElementById("detector-form");', explanation: 'Finds the HTML element with id="detector-form" and links it to a constant variable so we can easily bind interactions like submissions.' },
      { lineNum: 25, code: 'let currentReport = null;', explanation: 'A global tracker variable that stores our active report object. This is useful for copying the current report details to the clipboard.' },
      { lineNum: 31, code: 'headlineInput.addEventListener("input", ...)', explanation: 'Listens to keyboard inputs, pastes, and deletes inside the headline text area, triggering the character counter callback on every single keystroke.' },
      { lineNum: 32, code: 'const currentLength = headlineInput.value.length;', explanation: 'Retrieves the character count of the headline input.' },
      { lineNum: 35, code: 'if (currentLength >= 300) { ... }', explanation: 'Checks if the text length reaches the 300 character limit, transitioning the character count label to a bold red alert style for user feedback.' },
      { lineNum: 46, code: 'form.addEventListener("submit", async (event) => {', explanation: 'Catches form submission events. The "async" tag designates that we will make asynchronous internet requests (using "await") inside.' },
      { lineNum: 48, code: 'event.preventDefault();', explanation: 'Crucial AJAX method! It blocks the browser\'s default behavior of reloading the page on form submission, enabling smooth, instant on-page scans.' },
      { lineNum: 50, code: 'const headlineText = headlineInput.value.trim();', explanation: 'Trims out trailing and leading spaces from user headlines to prevent empty-space submissions from being analyzed.' },
      { lineNum: 54, code: 'resultBox.classList.add("result-hidden");', explanation: 'Uses the classList API to hide any previous scan reports so we don\'t display old results while running a new check.' },
      { lineNum: 55, code: 'loader.classList.remove("loader-hidden");', explanation: 'Unhides the loader spinner component, creating a responsive transition showing that analysis is underway.' },
      { lineNum: 60, code: 'const response = await fetch("/check", ...)', explanation: 'Initiates a server request using the Fetch API. We "await" the response asynchronously so the browser interface stays responsive and doesn\'t lock up.' },
      { lineNum: 63, code: 'headers: { "Content-Type": "application/json" }', explanation: 'Tells our Python backend that we are transmitting formatted JSON structured text data.' },
      { lineNum: 65, code: 'body: JSON.stringify({ headline: headlineText })', explanation: 'Converts a standard JavaScript object into a flat stringified JSON payload so it can cross network protocols safely.' },
      { lineNum: 74, code: 'const data = await response.json();', explanation: 'Converts the raw bytes returned from the Python server back into an easily readable JavaScript object.' },
      { lineNum: 78, code: 'setTimeout(() => { displayResults(data); }, 800);', explanation: 'Adds a comfortable 800-millisecond delay. This artificial loader time prevents the interface from flashing instantly, creating a more realistic research tool feel.' },
      { lineNum: 84, code: 'catch (error) { ... performLocalFallbackCheck(...) }', explanation: 'The safety net. If Python is not running (for example, if you deploy this frontend on free static GitHub Pages without a backend server), it catches the error and does the matching locally in the browser. This makes the frontend resilient!' },
      { lineNum: 95, code: 'function displayResults(data) {', explanation: 'A custom-built function responsible for modifying HTML tags, applying color modifiers, and rendering results.' },
      { lineNum: 104, code: 'if (data.is_suspicious) { ... }', explanation: 'Conditional block. If clickbait words exist, we apply warning styling and reveal matched keywords.' },
      { lineNum: 111, code: 'keywordTags.innerHTML = "";', explanation: 'Wipes out any keyword tags from previous runs to keep the tag container empty and fresh.' },
      { lineNum: 112, code: 'data.detected_keywords.forEach(keyword => {', explanation: 'A loop that reads every matched word, programmatically creates a brand-new <span> tag, styles it with ".keyword-tag", and embeds it into the tags container.' },
      { lineNum: 153, code: 'clearBtn.addEventListener("click", ...)', explanation: 'Clears the headline input and hides result widgets, reverting the application state back to default.' },
      { lineNum: 168, code: 'navigator.clipboard.writeText(...)', explanation: 'Leverages the modern Clipboard API to save our formatted news report text to the client\'s clipboard.' },
      { lineNum: 171, code: 'copyBtn.textContent = "✅ Copied to Clipboard!";', explanation: 'Modifies button text to give clear success feedback, and sets a 2-second timer to restore the original button text.' },
      { lineNum: 187, code: 'themeToggle.addEventListener("click", ...)', explanation: 'Listens to theme clicks, toggles the ".dark-theme" class on the document body, and saves the user preference in "localStorage" so it remains active when the page is refreshed.' }
    ]
  }
];

export const vivaQuestions: VivaQuestion[] = [
  {
    topic: 'Web Development',
    question: 'What is Flask and why do we use it in this project?',
    answer: 'Flask is a micro web framework written in Python. It is lightweight, flexible, and easy to learn, making it ideal for beginners. In this project, Flask serves as our backend web server, processing news headlines by running keyword comparisons and serving web pages to the browser.'
  },
  {
    topic: 'Web Development',
    question: 'Explain the difference between Frontend and Backend.',
    answer: 'Frontend is the user interface that runs directly inside the browser (HTML for structure, CSS for styling, and JavaScript for interactivity). Backend is the server-side architecture (Python/Flask here) that runs on a computer, processes user requests, holds data securely, and runs advanced logic away from the browser.'
  },
  {
    topic: 'JavaScript',
    question: 'What does event.preventDefault() do in the form submit handler?',
    answer: 'By default, HTML forms reload the entire page when submitted. event.preventDefault() stops this reload behavior. This allows us to use JavaScript fetch() to send headline data to Flask in the background, keeping the user experience seamless, smooth, and modern (AJAX).'
  },
  {
    topic: 'Python',
    question: 'Why do we use .lower() on both the headline and the keywords?',
    answer: 'To ensure a case-insensitive match! If a user enters "SHOCKING", and our keyword is "shocking", a simple comparison would fail because of capitalization differences. converting both strings to lowercase guarantees they will match perfectly.'
  },
  {
    topic: 'Web Development',
    question: 'What is AJAX and how did we implement it?',
    answer: 'AJAX stands for Asynchronous JavaScript and XML. It allows a web page to update parts of a page dynamically without reloading the entire page. We implemented it using JavaScript\'s modern "fetch()" API combined with "async/await" to communicate with our "/check" endpoint in Flask.'
  },
  {
    topic: 'CSS',
    question: 'What is the purpose of CSS Variables (:root) in style.css?',
    answer: 'CSS variables allow us to store style values (like hex colors) in a single place. We define them in the :root selector so they are globally accessible. This is what makes our Dark Mode extremely easy to implement—by simply redefining these variable values inside a ".dark-theme" class.'
  },
  {
    topic: 'Security',
    question: 'Why is it important to state that this is an awareness tool and not a true/false validator?',
    answer: 'Because keyword matching is a simple, rule-based check. It cannot determine factual truth. Stating this limitation is a key component of ethical software design, helping prevent users from falsely trusting fake news that avoids clickbait keywords, or distrusting reputable breaking news that contains urgent phrasing.'
  }
];
