# Build CIN Checker

## You

# CIN checker

Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.

FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.

**Use AI. We expect it.** Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.

There is one task. It takes about 3 hours. Send everything from the [Send your work](https://careers.filesure.in/project/send) tab by **Friday, 1 January at 11:59 pm India time**.

## The task: build a CIN checker

Every Indian company has a 21-character Corporate Identity Number (CIN), for example L17110MH1973PLC019786. Every LLP has an LLPIN, for example AAA-1234. Build a web page where someone pastes a list of CINs and LLPINs, one per line, and gets back what each one means:

- Valid or not (and if not, exactly what is wrong)
- Company or LLP
- Listed or unlisted
- State
- Year of incorporation
- Company type (public, private, one-person company, government company, …)

Research the CIN format yourself. Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).



**How we assess the project.** AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

- How clear and pleasant it is to use, the first time, with no instructions
- Layout, typography, spacing and colour
- How it looks and works on a phone as well as on a laptop
- What it shows when the input is empty, wrong, or very long

## What to send

1. **Live link to the page.** It must open for anyone, without signing in.
2. **Code repository.** A public GitHub link, with all your code pushed.
3. **Your full AI chats.** Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, **and also save each chat as a Markdown file (.md)** in a folder named **ai-chats** in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
4. **A video where you show us your project,** as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.

**Without the AI chats and the video, the project is not reviewed.**

## The video: show us your project, as you would in a live interview

Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.



We’d like to hear the story of your project:

- **What you built.** Open the page and use it, the way a customer would.
- **How the parts connect.** Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.
- **The decisions you made.** What did you choose, and why? What did you decide against?
- **How you steered the AI.** What did you ask for, and where did you have to change its direction?
- **What the AI got wrong.** Show us a real example.
- **How you fixed it.** How did you notice, and what did you do?

**Talk to us, don’t read to us.** In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.

**If you read from a script, we can’t take your project forward, because we can’t tell what you understand.**

## The next round: live, with your AI tools

If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.

## What we look at

- **Does it work?** We’ll paste in tricky numbers.
- **Is it well designed?** Would a first-time visitor understand it and enjoy it?
- **How do you prompt?** Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
- **Do you understand what you built?** Can you explain it simply?

### Thinking

**Clarifying the build**

I’m ready to help turn this assignment into a polished beginner-friendly demo. I can guide the stack, folder structure, responsive UI, filtering, theme toggle, charts, and deployment. Which part should I start with: setup, dashboard code, or project plan?

**Clarified the build**

### Worked for a few seconds

*Worked for a few seconds*

## ChatGPT

This is a practical engineering assignment, and we should approach it like we're building a real feature for **FileSure**, not just a college project.

My recommendation: let's build a polished, production-style **CIN & LLPIN Checker** using free tools, with no paid APIs or hosting.

## 1. What we're going to build

<box border radius="2xl" gap={3} padding={3}>
  <box background="#101D32" theme="dark" radius="lg" padding={3} gap={2}>
    <row align="center" justify="between">
      <row align="center" gap={2}>
        <icon name="shield-check" color="#67D6B0" size="xl"/>
        **FileSure**
      </row>
      <badge color="success">Free CIN Checker</badge>
    </row>
    <title color="#FFFFFF" size="2xl">Company Identity Checker</title>
    <text color="#CBD5E1" size="sm">Decode and validate Indian company and LLP identification numbers.</text>
    <box background="#FFFFFF" radius="md" padding={3} gap={2}>
      <text color="#64748B" size="xs" weight="medium">ENTER CIN / LLPIN NUMBERS</text>
      <box background="#F1F5F9" radius="md" padding={3}>
        <text color="#334155" size="sm">L17110MH1973PLC019786</text>
        <text color="#334155" size="sm">AAA-1234</text>
      </box>
      <box background="#176B52" radius="md" padding={3} align="center">
        <text color="#FFFFFF" weight="semibold">Check Numbers →</text>
      </box>
    </box>
    <grid columns={2} gap={2}>
      <grid-item>
        <box background="#1D3148" radius="md" padding={2}>
          <title color="#FFFFFF" size="xl">02</title>
          <text color="#CBD5E1" size="xs">Numbers checked</text>
        </box>
      </grid-item>
      <grid-item>
        <box background="#1D3148" radius="md" padding={2}>
          <title color="#67D6B0" size="xl">01</title>
          <text color="#CBD5E1" size="xs">Valid numbers</text>
        </box>
      </grid-item>
    </grid>
  </box>
  <caption>Concept preview of the interface, not the finished application.</caption>
</box>

## 2. Technology stack

We'll keep everything free and beginner-friendly.

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Professional responsive design |
| JavaScript | CIN/LLPIN validation and decoding |
| Git & GitHub | Version control |
| GitHub Pages | Free hosting |

**No backend is required** for the core task. CIN and LLPIN decoding can happen directly in the browser.

Important distinction: we'll validate the identifier's format and decode its encoded information. We won't falsely claim that a number is an officially registered company unless verified against MCA records.

## 3. Features we'll implement

| Feature | Functionality |
|---|---|
| CIN validation | Check all 21 characters |
| LLPIN validation | Check LLPIN structure |
| Entity detection | Company or LLP |
| Listing status | Listed or unlisted |
| State detection | Decode state code |
| Incorporation year | Extract year |
| Company classification | Public, private, OPC, government, etc. |
| Error handling | Explain exactly what's wrong |
| Bulk processing | Multiple numbers at once |
| Copy results | Copy decoded information |
| Export | Download results as CSV |
| Responsive design | Mobile and desktop |

## 4. CIN format research

A standard CIN has 21 characters.

Example:

`L17110MH1973PLC019786`

| Position | Value | Meaning |
|---|---|---|
| 1 | L | Listed status |
| 2–6 | 17110 | Industry/activity code |
| 7–8 | MH | Maharashtra |
| 9–12 | 1973 | Incorporation year |
| 13–15 | PLC | Company classification |
| 16–21 | 019786 | Registration number |

We'll research and implement the official coding rules, including exceptional and edge cases.

## 5. Three-hour development plan

<list connector="solid" marker="number" gap={2}>
  <list-item>
    **Phase 1 – Research (25 minutes)**

    Understand CIN and LLPIN structures, state codes, company types and validation rules.
  </list-item>
  <list-item>
    **Phase 2 – Development (75 minutes)**

    Build the interface, validation engine, decoding logic and error handling.
  </list-item>
  <list-item>
    **Phase 3 – Testing (30 minutes)**

    Test valid, invalid, duplicate, empty and very large inputs.
  </list-item>
  <list-item>
    **Phase 4 – Deployment (20 minutes)**

    Push code to GitHub and publish through GitHub Pages.
  </list-item>
  <list-item>
    **Phase 5 – Documentation and video (30 minutes)**

    Prepare README, genuine AI chat exports and a demonstration recording.
  </list-item>
</list>

## 6. Submission checklist

- [ ] Public live application link
- [ ] Public GitHub repository
- [ ] Complete source code
- [ ] `ai-chats/` folder containing genuine, unedited Markdown chat exports
- [ ] AI conversation share links
- [ ] Five-minute project demonstration video
- [ ] README with architecture, validation rules and limitations

**One important thing:** Don't fabricate AI chat exports or ask AI to recreate conversations. Save the actual conversations as requested by FileSure.

---

## Let's start building

I suggest we use your Windows terminal and create the entire project step by step. I'll provide complete files and exact commands, explain what each part does, and we'll test before deployment.

Our target is not merely a working assignment. It's a project that demonstrates that you can use AI, identify its mistakes, verify its output and deliver a working product.

## You

ok

### Thinking

**Continuing setup**

I’m keeping the next step practical: open the project folder in the editor, then create the starter HTML, CSS, and JavaScript files. I’m avoiding firm claims about identifier formats until official references are checked.

**Continued setup**

### Thinking

**Searched 20 websites**

### Worked for 8s

*Worked for 8s*

## ChatGPT

Great. We'll build it step by step on your **Windows terminal**, using VS Code and free tools.

We'll use plain HTML, CSS and JavaScript initially. No unnecessary frameworks, no paid APIs.

**Project name:** `filesure-cin-checker`

### Step 1 — Create the project

Open VS Code terminal (`Ctrl + ``) and execute these commands:

```powershell
mkdir filesure-cin-checker
cd filesure-cin-checker

mkdir css
mkdir js
mkdir ai-chats

New-Item index.html
New-Item css/style.css
New-Item js/app.js
New-Item README.md
```

Your folder structure should look like this:

```text
filesure-cin-checker/
│
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── app.js
└── ai-chats/
```

### Step 2 — Understand the validation rules

Before writing code, we need to avoid a major mistake: **format validation is not the same as official MCA verification.**

The CIN structure is documented as follows:

- Character 1: `L` or `U`
- Characters 2–6: five-digit industry code
- Characters 7–8: state code
- Characters 9–12: incorporation year
- Characters 13–15: company classification
- Characters 16–21: six-digit registration number. <Cite refs={["turn689493search36","turn689493search38"]}/>

We'll also distinguish between:
- Valid structure
- Invalid structure
- Unknown or unsupported code
- Official registration status (not verified by our offline checker)

This distinction will make the application more trustworthy.

Useful research reference: <Link ref="turn689493search36" title="MCA company master-data metadata"/>.

### Step 3 — Open the project

After the commands finish, execute:

```powershell
code .
```

This opens the project in VS Code.

**Research note:** LLPIN uses a three-letter series and four-digit number, such as `AAA-1234`. Unlike CIN, it does not encode the state, incorporation year or company type. <Cite refs={["turn374359search0","turn374359search2"]}/>

<badge color="success">Next milestone</badge> Build the validation engine first, then connect it to the interface.

**Tell me once the folder is created and VS Code is open.** We'll write the complete code together, one file at a time. 

<Link url="https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/find-llpin.html" title="Official MCA LLPIN lookup"/>

## You

PS C:\Users\pradu>

## ChatGPT

You're currently in PowerShell at:

`PS C:\Users\pradu>`

Perfect. Now copy and paste these commands **one by one**:

**1. Create the project folder**

```powershell
mkdir filesure-cin-checker
```

**2. Enter the folder**

```powershell
cd filesure-cin-checker
```

**3. Create project files and folders**

```powershell
mkdir css, js, ai-chats
New-Item index.html
New-Item css/style.css
New-Item js/app.js
New-Item README.md
```

**4. Open in VS Code**

```powershell
code .
```

<badge color="success">Expected location</badge>

`PS C:\Users\pradu\filesure-cin-checker>`

Run these commands and tell me what appears. We'll proceed from there.

## You

new window poped in vs code

## ChatGPT

Perfect! Your project is now open in VS Code.

### Step 2 — Create the application structure

Look at the left sidebar (Explorer). You should see:

```text
filesure-cin-checker
├── ai-chats
├── css
│   └── style.css
├── js
│   └── app.js
├── index.html
└── README.md
```

### Step 3 — Open `index.html`

1. Click `index.html` in the left sidebar.
2. Copy the following complete code.
3. Paste it into the editor.
4. Press `Ctrl + S`.

<CodeBlock language="html" editable>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Validate and decode Indian CIN and LLPIN numbers in bulk.">
    <title>CIN & LLPIN Checker | FileSure</title>
    <link rel="stylesheet" href="css/style.css">
</head>
<body>

    <header class="navbar">
        <a href="#" class="brand">
            <span class="brand-icon">F</span>
            <span>FileSure</span>
        </a>
        <span class="nav-label">CIN & LLPIN VALIDATOR</span>
    </header>

    <main class="container">

        <section class="hero">
            <span class="eyebrow">INDIAN CORPORATE IDENTIFICATION</span>
            <h1>Know what a company number means.</h1>
            <p>Validate and decode CIN and LLPIN identifiers.
               Check multiple numbers in seconds.</p>
        </section>

        <section class="checker-card">

            <div class="card-heading">
                <div>
                    <h2>Identity checker</h2>
                    <p>Enter one or more identifiers, one per line.</p>
                </div>
                <span class="format-tag">BULK CHECK</span>
            </div>

            <label for="cinInput">CIN / LLPIN NUMBERS</label>

            <textarea
                id="cinInput"
                placeholder="L17110MH1973PLC019786&#10;AAA-1234"
                spellcheck="false"
            ></textarea>

            <div class="input-footer">
                <span id="inputCount">0 identifiers</span>
                <button id="clearBtn" class="text-button" type="button">
                    Clear input
                </button>
            </div>

            <button id="checkBtn" class="primary-button" type="button">
                Check identifiers <span>→</span>
            </button>

            <p class="privacy-note">
                Your input is processed locally in your browser.
            </p>
        </section>

        <section id="resultsSection" class="results-section" hidden>
            <div class="results-heading">
                <div>
                    <h2>Validation results</h2>
                    <p id="resultSummary"></p>
                </div>
                <button id="exportBtn" class="secondary-button" type="button">
                    Export CSV
                </button>
            </div>
            <div id="resultsContainer"></div>
        </section>

        <section class="info-section">
            <h2>Understanding corporate identifiers</h2>
            <div class="info-grid">
                <article class="info-card">
                    <h3>CIN</h3>
                    <p>A 21-character Corporate Identity Number assigned to Indian companies.</p>
                </article>
                <article class="info-card">
                    <h3>LLPIN</h3>
                    <p>A Limited Liability Partnership Identification Number.</p>
                </article>
            </div>
        </section>

        <p class="disclaimer">
            This tool checks identifier structure and decodes available
            information. It does not confirm official MCA registration
            or current company status.
        </p>

    </main>

    <footer>
        <span>FileSure CIN Checker</span>
        <span>Built for clarity and accuracy.</span>
    </footer>

    <script src="js/app.js"></script>
</body>
</html>
</CodeBlock>

**Your task now:** Save the file and tell me once done.

Next, we'll create the professional FileSure design in CSS, followed by the actual CIN/LLPIN validation engine.

## You

done

### Worked for a couple of seconds

*Worked for a couple of seconds*

## ChatGPT

Excellent. Now let's build the visual design.

### Step 4 — Design the FileSure interface

Open `css/style.css`, select everything, and replace it with this complete CSS.

The design will use:
- Professional navy and emerald colour palette.
- Clean typography and generous spacing.
- Responsive layout for phones and laptops.
- Clear input and result sections.
- Subtle hover effects.

<CodeBlock language="css" editable>
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap');

:root {
    --navy: #142b3b;
    --navy-light: #203e50;
    --green: #168467;
    --green-dark: #106c53;
    --background: #f5f7f8;
    --white: #ffffff;
    --text: #243746;
    --muted: #71808c;
    --border: #e3e9ed;
    --success: #168467;
    --danger: #d64d4d;
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'DM Sans', sans-serif;
    background: var(--background);
    color: var(--text);
    min-height: 100vh;
}

/* NAVIGATION */

.navbar {
    height: 76px;
    padding: 0 8%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: var(--white);
    border-bottom: 1px solid var(--border);
}

.brand {
    display: flex;
    align-items: center;
    gap: 11px;
    color: var(--navy);
    font-family: 'Manrope', sans-serif;
    font-size: 23px;
    font-weight: 800;
    text-decoration: none;
}

.brand-icon {
    width: 36px;
    height: 36px;
    display: grid;
    place-items: center;
    background: var(--green);
    color: white;
    border-radius: 9px;
    font-size: 21px;
}

.nav-label {
    color: var(--muted);
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1.4px;
}

/* MAIN CONTAINER */

.container {
    width: min(900px, 90%);
    margin: auto;
}

/* HERO */

.hero {
    text-align: center;
    padding: 75px 10px 42px;
}

.eyebrow {
    color: var(--green);
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 1.8px;
}

.hero h1 {
    max-width: 700px;
    margin: 18px auto 14px;
    font-family: 'Manrope', sans-serif;
    font-size: clamp(30px, 5vw, 46px);
    line-height: 1.2;
    letter-spacing: -1.5px;
    color: var(--navy);
}

.hero p {
    max-width: 520px;
    margin: auto;
    color: var(--muted);
    font-size: 15px;
    line-height: 1.8;
}

/* CHECKER CARD */

.checker-card {
    background: var(--white);
    padding: 32px;
    border: 1px solid var(--border);
    border-radius: 15px;
    box-shadow: 0 8px 30px rgba(20, 43, 59, 0.045);
}

.card-heading {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 15px;
    margin-bottom: 28px;
}

.card-heading h2,
.results-heading h2 {
    font-family: 'Manrope', sans-serif;
    color: var(--navy);
    font-size: 21px;
    font-weight: 800;
}

.card-heading p,
.results-heading p {
    margin-top: 6px;
    font-size: 13px;
    color: var(--muted);
}

.format-tag {
    background: #e9f5f1;
    color: var(--green-dark);
    border-radius: 5px;
    padding: 7px 10px;
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 0.8px;
    white-space: nowrap;
}

/* INPUT */

label {
    display: block;
    margin-bottom: 10px;
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.8px;
    color: var(--navy);
}

textarea {
    width: 100%;
    min-height: 155px;
    padding: 17px;
    resize: vertical;
    border: 1px solid var(--border);
    border-radius: 9px;
    outline: none;
    background: #fbfcfd;
    color: var(--text);
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    line-height: 2;
    transition: border 0.2s, box-shadow 0.2s;
}

textarea:focus {
    border-color: var(--green);
    box-shadow: 0 0 0 3px rgba(22, 132, 103, 0.10);
}

textarea::placeholder {
    color: #a6b0b8;
}

.input-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 11px 0 22px;
    font-size: 12px;
    color: var(--muted);
}

.text-button {
    border: none;
    background: none;
    color: var(--green);
    font-family: inherit;
    font-size: 12px;
    font-weight: 700;
    cursor: pointer;
}

.text-button:hover {
    color: var(--green-dark);
}

/* BUTTONS */

.primary-button {
    width: 100%;
    padding: 15px 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    border: none;
    border-radius: 8px;
    background: var(--green);
    color: white;
    font-family: inherit;
    font-size: 14px;
    font-weight: 700;
    cursor: pointer;
    transition: background 0.2s, transform 0.2s;
}

.primary-button:hover {
    background: var(--green-dark);
    transform: translateY(-1px);
}

.primary-button:focus-visible,
.secondary-button:focus-visible,
.text-button:focus-visible {
    outline: 3px solid rgba(22, 132, 103, 0.35);
    outline-offset: 3px;
}

.privacy-note {
    margin-top: 15px;
    text-align: center;
    color: var(--muted);
    font-size: 11px;
}

/* RESULTS */

.results-section {
    margin-top: 38px;
}

.results-heading {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 15px;
    margin-bottom: 18px;
}

.secondary-button {
    padding: 10px 15px;
    border: 1px solid var(--border);
    border-radius: 7px;
    background: white;
    color: var(--navy);
    font-family: inherit;
    font-size: 12px;
    font-weight: 700;
    cursor: pointer;
}

.secondary-button:hover {
    border-color: var(--green);
    color: var(--green);
}

.result-card {
    margin-bottom: 13px;
    padding: 20px;
    background: white;
    border: 1px solid var(--border);
    border-radius: 10px;
}

.result-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    flex-wrap: wrap;
    margin-bottom: 16px;
}

.result-number {
    font-family: monospace;
    font-size: 14px;
    font-weight: 700;
    overflow-wrap: anywhere;
}

.status {
    padding: 5px 10px;
    border-radius: 20px;
    font-size: 11px;
    font-weight: 700;
}

.status.valid {
    background: #e6f5ee;
    color: #16734f;
}

.status.invalid {
    background: #fff0ef;
    color: #c13d3d;
}

.result-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 15px;
}

.result-item {
    padding: 11px;
    background: #f7f9fa;
    border-radius: 7px;
}

.result-item small {
    display: block;
    margin-bottom: 5px;
    color: var(--muted);
    font-size: 10px;
}

.result-item strong {
    color: var(--navy);
    font-size: 13px;
    overflow-wrap: anywhere;
}

.error-message {
    margin-top: 12px;
    padding: 10px 12px;
    border-radius: 6px;
    background: #fff4f2;
    color: #b83e3e;
    font-size: 12px;
    line-height: 1.6;
}

/* INFORMATION SECTION */

.info-section {
    padding: 55px 0 30px;
}

.info-section h2 {
    margin-bottom: 20px;
    color: var(--navy);
    font-family: 'Manrope', sans-serif;
    font-size: 21px;
}

.info-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
}

.info-card {
    padding: 22px;
    background: white;
    border: 1px solid var(--border);
    border-radius: 10px;
}

.info-card h3 {
    margin-bottom: 9px;
    color: var(--green);
    font-size: 17px;
}

.info-card p {
    color: var(--muted);
    font-size: 13px;
    line-height: 1.8;
}

/* DISCLAIMER */

.disclaimer {
    margin: 10px 0 40px;
    padding: 15px;
    border-left: 3px solid var(--green);
    background: #edf4f1;
    color: #52665e;
    font-size: 12px;
    line-height: 1.8;
}

/* FOOTER */

footer {
    padding: 25px 8%;
    display: flex;
    justify-content: space-between;
    gap: 15px;
    background: var(--navy);
    color: #cbd5dc;
    font-size: 12px;
}

/* MOBILE RESPONSIVENESS */

@media (max-width: 600px) {

    .navbar {
        height: 65px;
        padding: 0 5%;
    }

    .brand {
        font-size: 20px;
    }

    .nav-label {
        font-size: 9px;
        letter-spacing: 0.5px;
    }

    .container {
        width: 92%;
    }

    .hero {
        padding: 55px 5px 30px;
    }

    .hero h1 {
        letter-spacing: -0.8px;
    }

    .hero p {
        font-size: 13px;
    }

    .checker-card {
        padding: 20px;
    }

    .card-heading {
        align-items: flex-start;
    }

    .card-heading h2 {
        font-size: 18px;
    }

    .result-grid {
        grid-template-columns: repeat(2, 1fr);
    }

    .results-heading {
        align-items: flex-start;
    }

    .info-grid {
        grid-template-columns: 1fr;
    }

    footer {
        flex-direction: column;
        text-align: center;
    }
}

@media (max-width: 360px) {
    .format-tag {
        font-size: 9px;
        padding: 6px;
    }

    .result-grid {
        grid-template-columns: 1fr;
    }
}
</CodeBlock>

### Step 5 — Save and preview

1. Press `Ctrl + S`.
2. Open `index.html`.
3. Right-click and select **Open with Live Server** if you have the Live Server extension installed.

If you don't have Live Server, install it from the VS Code Extensions marketplace, or tell me and I'll give you another way to preview.

<badge color="success">Design milestone</badge>

Once the page opens, send me a screenshot. Then we'll build the actual JavaScript validation engine — the most important part of this assignment.

## You

![image.webp](files/image.webp)

### Worked for 4s

*Worked for 4s*

## ChatGPT

Perfect! Your folder structure is correct, and I can see that **Live Server is installed**.

One small step remains.

### Step 1 — Start Live Server

Look at the bottom-right corner of VS Code.

You should see:

<badge color="success">Go Live</badge>

1. Click **Go Live**.
2. Your default browser should open automatically.
3. You should see your FileSure CIN Checker page.

### Step 2 — Check the design

If the browser opens, check whether you can see:
- FileSure branding
- Company Identity Checker heading
- CIN / LLPIN input box
- Green Check Identifiers button
- Understanding Corporate Identifiers section

**Ignore the Gemini CLI warning** in the bottom-right popup. It is unrelated to our project.

Send me a screenshot of the browser after clicking Go Live.

Next, we'll build the JavaScript engine that actually validates and decodes CIN and LLPIN numbers.

## You

![image(1).webp](files/image(1).webp)

### Thinking

**Planning validation logic**

I’m preparing JavaScript validators for CIN and LLPIN inputs. I’ll normalize case and formatting, validate structural components, check known state and company-type codes, and include clear examples with expected results.

**Planned validation logic**

### Thinking

**Searched 12 websites**

### Worked for 20s

*Worked for 20s*

## ChatGPT

Excellent! <badge color="success">Design working</badge>

Your application is opening successfully at `127.0.0.1:5500`.

The design looks clean and professional. The spacing, typography, colours and input area are working correctly.

One important thing: right now, this is only the frontend. The Check Identifiers button won't validate anything until we implement JavaScript.

## Step 6 — Build the validation engine

This is the most important part of your assignment. We'll implement:
1. CIN structure validation.
2. LLPIN structure validation.
3. State-code decoding.
4. Incorporation-year extraction.
5. Listed/unlisted detection.
6. Company classification.
7. Specific error messages.
8. Bulk validation and CSV export.

### Step 6A — Open `js/app.js`

Delete anything currently inside `app.js` and paste this complete code.

The engine will distinguish format errors from unsupported codes instead of pretending every structurally correct identifier is officially verified.

<CodeBlock language="javascript" editable>
"use strict";

// ==========================================
// FILESURE - CIN & LLPIN VALIDATION ENGINE
// ==========================================

// State and Union Territory codes
const STATE_CODES = {
    AN: "Andaman and Nicobar Islands",
    AP: "Andhra Pradesh",
    AR: "Arunachal Pradesh",
    AS: "Assam",
    BR: "Bihar",
    CH: "Chandigarh",
    CG: "Chhattisgarh",
    DD: "Daman and Diu",
    DL: "Delhi",
    DN: "Dadra and Nagar Haveli",
    GA: "Goa",
    GJ: "Gujarat",
    HR: "Haryana",
    HP: "Himachal Pradesh",
    JK: "Jammu and Kashmir",
    JH: "Jharkhand",
    KA: "Karnataka",
    KL: "Kerala",
    LA: "Ladakh",
    LD: "Lakshadweep",
    MP: "Madhya Pradesh",
    MH: "Maharashtra",
    MN: "Manipur",
    ML: "Meghalaya",
    MZ: "Mizoram",
    NL: "Nagaland",
    OD: "Odisha",
    OR: "Odisha (legacy code)",
    PY: "Puducherry",
    PB: "Punjab",
    RJ: "Rajasthan",
    SK: "Sikkim",
    TN: "Tamil Nadu",
    TS: "Telangana",
    TR: "Tripura",
    UP: "Uttar Pradesh",
    UK: "Uttarakhand",
    UA: "Uttarakhand (legacy code)",
    WB: "West Bengal"
};

// Recognized CIN company classification codes
const COMPANY_TYPES = {
    PLC: "Public Limited Company",
    PTC: "Private Limited Company",
    OPC: "One Person Company",
    GOI: "Union Government Company",
    SGC: "State Government Company",
    FLC: "Foreign Public Limited Company",
    FTC: "Foreign Private Limited Company",
    NPL: "Section 8 / Non-Profit Company",
    ULL: "Unlimited Liability Public Company",
    ULT: "Unlimited Liability Private Company",
    GAP: "Guarantee and Association Public Company",
    GAT: "Guarantee and Association Private Company",
    GLC: "Government Limited Company"
};

const MAX_IDENTIFIERS = 500;

let latestResults = [];

// ==========================================
// GENERAL HELPERS
// ==========================================

function createResult(input, type, valid, details, errors = []) {
    return {
        input,
        type,
        valid,
        details,
        errors
    };
}

// ==========================================
// CIN VALIDATION
// ==========================================

function validateCIN(cin) {
    const errors = [];
    const value = cin.toUpperCase();

    if (value.length !== 21) {
        errors.push(
            `Incorrect length: expected 21 characters, received ${value.length}.`
        );
    }

    if (!["L", "U"].includes(value[0])) {
        errors.push(
            "Character 1 must be L (listed) or U (unlisted)."
        );
    }

    if (value.length >= 6 && !/^\d{5}$/.test(value.slice(1, 6))) {
        errors.push(
            "Characters 2–6 must contain exactly five digits for the industry code."
        );
    }

    if (value.length >= 8) {
        const stateCode = value.slice(6, 8);

        if (!/^[A-Z]{2}$/.test(stateCode)) {
            errors.push(
                "Characters 7–8 must be a two-letter state or territory code."
            );
        } else if (!STATE_CODES[stateCode]) {
            errors.push(
                `Unknown state code: ${stateCode}.`
            );
        }
    }

    if (value.length >= 12) {
        const yearText = value.slice(8, 12);

        if (!/^\d{4}$/.test(yearText)) {
            errors.push(
                "Characters 9–12 must contain a four-digit incorporation year."
            );
        } else {
            const year = Number(yearText);

            if (year < 1857 || year > new Date().getFullYear()) {
                errors.push(
                    `Incorporation year ${year} is outside the supported range.`
                );
            }
        }
    }

    if (value.length >= 15) {
        const companyCode = value.slice(12, 15);

        if (!/^[A-Z]{3}$/.test(companyCode)) {
            errors.push(
                "Characters 13–15 must contain a three-letter company classification code."
            );
        } else if (!COMPANY_TYPES[companyCode]) {
            errors.push(
                `Unrecognized company classification code: ${companyCode}.`
            );
        }
    }

    if (value.length >= 21) {
        const registrationNumber = value.slice(15, 21);

        if (!/^\d{6}$/.test(registrationNumber)) {
            errors.push(
                "Characters 16–21 must contain six registration digits."
            );
        } else if (/^0+$/.test(registrationNumber)) {
            errors.push(
                "The registration number cannot be all zeros."
            );
        }
    }

    const details = {
        entity: "Company",
        listingStatus:
            value[0] === "L" ? "Listed" :
            value[0] === "U" ? "Unlisted" : "Unknown",
        industryCode:
            /^\d{5}$/.test(value.slice(1, 6))
                ? value.slice(1, 6) : "Unknown",
        state:
            STATE_CODES[value.slice(6, 8)] || "Unknown",
        incorporationYear:
            /^\d{4}$/.test(value.slice(8, 12))
                ? value.slice(8, 12) : "Unknown",
        companyType:
            COMPANY_TYPES[value.slice(12, 15)] || "Unknown",
        registrationNumber:
            /^\d{6}$/.test(value.slice(15, 21))
                ? value.slice(15, 21) : "Unknown"
    };

    return createResult(
        cin,
        "CIN",
        errors.length === 0,
        details,
        errors
    );
}

// ==========================================
// LLPIN VALIDATION
// ==========================================

function validateLLPIN(llpin) {
    const value = llpin.toUpperCase();
    const errors = [];

    // Accept both AAA-1234 and AAA1234
    if (!/^[A-Z]{3}-?\d{4}$/.test(value)) {
        errors.push(
            "Invalid LLPIN format. Expected three letters followed by a hyphen (optional) and four digits, for example AAA-1234."
        );
    }

    return createResult(
        llpin,
        "LLPIN",
        errors.length === 0,
        {
            entity: "Limited Liability Partnership",
            listingStatus: "Not applicable",
            industryCode: "Not encoded",
            state: "Not encoded in LLPIN",
            incorporationYear: "Not encoded in LLPIN",
            companyType: "Limited Liability Partnership",
            registrationNumber: "Not separately encoded"
        },
        errors
    );
}

// ==========================================
// IDENTIFIER DETECTION
// ==========================================

function validateIdentifier(identifier) {
    const value = identifier.trim();

    if (!value) {
        return null;
    }

    if (/^[A-Za-z]{3}-?\d{4}$/.test(value)) {
        return validateLLPIN(value);
    }

    if (value.length === 21 || /^[LU]/i.test(value)) {
        return validateCIN(value);
    }

    return createResult(
        value,
        "Unknown",
        false,
        {},
        [
            "Unrecognized identifier. Enter a 21-character CIN or an LLPIN such as AAA-1234."
        ]
    );
}

// ==========================================
// SAFE HTML OUTPUT
// ==========================================

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

// ==========================================
// DISPLAY RESULTS
// ==========================================

function displayResults(results) {
    const container = document.getElementById("resultsContainer");
    const section = document.getElementById("resultsSection");

    container.replaceChildren();

    const validCount = results.filter(item => item.valid).length;
    const invalidCount = results.length - validCount;

    document.getElementById("resultSummary").textContent =
        `${results.length} checked · ${validCount} valid · ${invalidCount} invalid`;

    results.forEach(result => {
        const card = document.createElement("article");
        card.className = "result-card";

        const statusClass = result.valid ? "valid" : "invalid";
        const statusText = result.valid
            ? "Format valid"
            : "Invalid";

        const fields = result.valid
            ? Object.entries(result.details).map(([key, value]) => `
                <div class="result-item">
                    <small>${escapeHTML(formatLabel(key))}</small>
                    <strong>${escapeHTML(value)}</strong>
                </div>
            `).join("")
            : "";

        const errors = result.errors.map(error => `
            <div class="error-message">${escapeHTML(error)}</div>
        `).join("");

        card.innerHTML = `
            <div class="result-top">
                <span class="result-number">${escapeHTML(result.input)}</span>
                <span class="status ${statusClass}">${statusText}</span>
            </div>

            <div class="result-item">
                <small>Identifier type</small>
                <strong>${escapeHTML(result.type)}</strong>
            </div>

            ${result.valid ? `
                <div class="result-grid">
                    ${fields}
                </div>
                <div class="disclaimer">
                    Format validated only. MCA registration and current status have not been verified.
                </div>
            ` : errors}
        `;

        container.appendChild(card);
    });

    section.hidden = false;
}

function formatLabel(key) {
    const labels = {
        entity: "Entity type",
        listingStatus: "Listing status",
        industryCode: "Industry code",
        state: "State / Territory",
        incorporationYear: "Incorporation year",
        companyType: "Company type",
        registrationNumber: "Registration number"
    };

    return labels[key] || key;
}

// ==========================================
// INPUT COUNTER
// ==========================================

const input = document.getElementById("cinInput");
const inputCount = document.getElementById("inputCount");

function updateInputCount() {
    const count = input.value
        .split(/\r?\n/)
        .filter(line => line.trim().length > 0)
        .length;

    inputCount.textContent =
        `${count} identifier${count === 1 ? "" : "s"}`;
}

input.addEventListener("input", updateInputCount);

// ==========================================
// CHECK BUTTON
// ==========================================

document.getElementById("checkBtn").addEventListener("click", () => {
    const lines = input.value
        .split(/\r?\n/)
        .map(line => line.trim())
        .filter(Boolean);

    if (lines.length === 0) {
        alert("Please enter at least one CIN or LLPIN.");
        input.focus();
        return;
    }

    if (lines.length > MAX_IDENTIFIERS) {
        alert(`Maximum ${MAX_IDENTIFIERS} identifiers allowed per check.`);
        return;
    }

    latestResults = lines.map(validateIdentifier);

    displayResults(latestResults);
});

// ==========================================
// CLEAR BUTTON
// ==========================================

document.getElementById("clearBtn").addEventListener("click", () => {
    input.value = "";
    latestResults = [];

    updateInputCount();

    document.getElementById("resultsContainer").replaceChildren();
    document.getElementById("resultsSection").hidden = true;

    input.focus();
});

// ==========================================
// CSV EXPORT
// ==========================================

document.getElementById("exportBtn").addEventListener("click", () => {
    if (latestResults.length === 0) {
        alert("There are no results to export.");
        return;
    }

    const headers = [
        "Input",
        "Identifier Type",
        "Format Valid",
        "Entity",
        "Listing Status",
        "Industry Code",
        "State",
        "Incorporation Year",
        "Company Type",
        "Registration Number",
        "Errors"
    ];

    const rows = latestResults.map(result => {
        const details = result.details;

        return [
            result.input,
            result.type,
            result.valid ? "Yes" : "No",
            details.entity || "",
            details.listingStatus || "",
            details.industryCode || "",
            details.state || "",
            details.incorporationYear || "",
            details.companyType || "",
            details.registrationNumber || "",
            result.errors.join("; ")
        ];
    });

    const csv = [headers, ...rows]
        .map(row => row.map(value =>
            `"${String(value ?? "").replace(/"/g, '""')}"`
        ).join(","))
        .join("\r\n");

    const blob = new Blob(
        ["\uFEFF" + csv],
        { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "filesure-validation-results.csv";
    link.click();

    URL.revokeObjectURL(url);
});

// ==========================================
// INITIALIZE
// ==========================================

updateInputCount();

console.log("FileSure validation engine initialized.");
</CodeBlock>

### Step 6B — Save and test

Press `Ctrl + S`.

Your browser should refresh automatically. Now test these examples by pasting them into the input box:

<box border radius="lg" padding={3} gap={3}>
  **Test 1 — CIN**

  <row align="center" justify="between">
    `L17110MH1973PLC019786`
    <button size="sm" color="secondary" variant="outline" onClick={() => GenUI.copy("L17110MH1973PLC019786")}>
      <icon name="copy" size="xs"/> Copy
    </button>
  </row>
  <badge color="success">Expected: Format valid</badge>
  <divider color="subtle"/>
  **Test 2 — LLPIN**

  <row align="center" justify="between">
    `AAA-1234`
    <button size="sm" color="secondary" variant="outline" onClick={() => GenUI.copy("AAA-1234")}>
      <icon name="copy" size="xs"/> Copy
    </button>
  </row>
  <badge color="success">Expected: LLPIN format valid</badge>
  <divider color="subtle"/>
  **Test 3 — Invalid CIN**

  <row align="center" justify="between">
    `X17110MH1973PLC019786`
    <button size="sm" color="secondary" variant="outline" onClick={() => GenUI.copy("X17110MH1973PLC019786")}>
      <icon name="copy" size="xs"/> Copy
    </button>
  </row>
  <badge color="danger">Expected: Invalid listing character</badge>
  <divider color="subtle"/>
  **Test 4 — Invalid LLPIN**

  `ABC-12`
  <badge color="danger">Expected: Invalid LLPIN format</badge>
</box>

**Important technical limitation to remember:** Our current engine checks structure and recognized codes, not whether the five-digit NIC industry code exists in the official NIC catalogue. It also does not establish that an identifier exists in MCA records. We'll improve the validation depth before submission.

### Research references

- <Link ref="turn533690search36" title="MCA Corporate Data Management – CIN metadata"/>
- <Link ref="turn533690search37" title="Government CIN structure documentation"/>
- <Link ref="turn533690search3" title="Official MCA LLPIN lookup"/>

### Your next task

Run all four tests and send me a screenshot of the results.

Then we'll improve the error messages, test edge cases, refine the output cards and prepare the application for GitHub deployment.

**We're building this as a product, not just making the button work.**

## You

done

### Thinking

**Testing validation behavior**

I’m ready to test the saved code, but I notice one mismatch: an invalid LLPIN like `ABC-12` may be classified as unknown instead of showing an LLPIN format error. I’d adjust detection before testing.

**Tested validation behavior**

### Worked for 5s

*Worked for 5s*

## ChatGPT

Good. Before moving forward, let's verify the actual functionality.

### Step 7 — Run the test cases

Open your browser (`127.0.0.1:5500`) and paste these four lines together:

```text
L17110MH1973PLC019786
AAA-1234
X17110MH1973PLC019786
ABC-12
```

Click **Check identifiers**.

### One small correction before testing

Our current identifier detection can classify malformed LLPINs as unknown rather than invalid LLPINs.

In `js/app.js`, find `validateIdentifier()` and replace the entire function with:

<CodeBlock language="javascript" editable>
function validateIdentifier(identifier) {
    const value = identifier.trim();

    if (!value) return null;

    if (
        /^[A-Za-z]{3}-/.test(value) ||
        /^[A-Za-z]{3}\d/.test(value)
    ) {
        return validateLLPIN(value);
    }

    if (value.length === 21 || /^[LU]/i.test(value)) {
        return validateCIN(value);
    }

    return createResult(
        value,
        "Unknown",
        false,
        {},
        ["Unrecognized identifier. Enter a 21-character CIN or an LLPIN such as AAA-1234."]
    );
}
</CodeBlock>

Save with `Ctrl + S`.

### What I need from you

Send me a screenshot showing all four results.

We'll then work on improving validation accuracy, testing edge cases and preparing the GitHub repository.

## You

"use strict";

// ==========================================
// FILESURE - CIN & LLPIN VALIDATION ENGINE
// ==========================================

// State and Union Territory codes
const STATE_CODES = {
    AN: "Andaman and Nicobar Islands",
    AP: "Andhra Pradesh",
    AR: "Arunachal Pradesh",
    AS: "Assam",
    BR: "Bihar",
    CH: "Chandigarh",
    CG: "Chhattisgarh",
    DD: "Daman and Diu",
    DL: "Delhi",
    DN: "Dadra and Nagar Haveli",
    GA: "Goa",
    GJ: "Gujarat",
    HR: "Haryana",
    HP: "Himachal Pradesh",
    JK: "Jammu and Kashmir",
    JH: "Jharkhand",
    KA: "Karnataka",
    KL: "Kerala",
    LA: "Ladakh",
    LD: "Lakshadweep",
    MP: "Madhya Pradesh",
    MH: "Maharashtra",
    MN: "Manipur",
    ML: "Meghalaya",
    MZ: "Mizoram",
    NL: "Nagaland",
    OD: "Odisha",
    OR: "Odisha (legacy code)",
    PY: "Puducherry",
    PB: "Punjab",
    RJ: "Rajasthan",
    SK: "Sikkim",
    TN: "Tamil Nadu",
    TS: "Telangana",
    TR: "Tripura",
    UP: "Uttar Pradesh",
    UK: "Uttarakhand",
    UA: "Uttarakhand (legacy code)",
    WB: "West Bengal"
};

// Recognized CIN company classification codes
const COMPANY_TYPES = {
    PLC: "Public Limited Company",
    PTC: "Private Limited Company",
    OPC: "One Person Company",
    GOI: "Union Government Company",
    SGC: "State Government Company",
    FLC: "Foreign Public Limited Company",
    FTC: "Foreign Private Limited Company",
    NPL: "Section 8 / Non-Profit Company",
    ULL: "Unlimited Liability Public Company",
    ULT: "Unlimited Liability Private Company",
    GAP: "Guarantee and Association Public Company",
    GAT: "Guarantee and Association Private Company",
    GLC: "Government Limited Company"
};

const MAX_IDENTIFIERS = 500;

let latestResults = [];

// ==========================================
// GENERAL HELPERS
// ==========================================

function createResult(input, type, valid, details, errors = []) {
    return {
        input,
        type,
        valid,
        details,
        errors
    };
}

// ==========================================
// CIN VALIDATION
// ==========================================

function validateCIN(cin) {
    const errors = [];
    const value = cin.toUpperCase();

    if (value.length !== 21) {
        errors.push(
            `Incorrect length: expected 21 characters, received ${value.length}.`
        );
    }

    if (!["L", "U"].includes(value[0])) {
        errors.push(
            "Character 1 must be L (listed) or U (unlisted)."
        );
    }

    if (value.length >= 6 && !/^\d{5}$/.test(value.slice(1, 6))) {
        errors.push(
            "Characters 2–6 must contain exactly five digits for the industry code."
        );
    }

    if (value.length >= 8) {
        const stateCode = value.slice(6, 8);

        if (!/^[A-Z]{2}$/.test(stateCode)) {
            errors.push(
                "Characters 7–8 must be a two-letter state or territory code."
            );
        } else if (!STATE_CODES[stateCode]) {
            errors.push(
                `Unknown state code: ${stateCode}.`
            );
        }
    }

    if (value.length >= 12) {
        const yearText = value.slice(8, 12);

        if (!/^\d{4}$/.test(yearText)) {
            errors.push(
                "Characters 9–12 must contain a four-digit incorporation year."
            );
        } else {
            const year = Number(yearText);

            if (year < 1857 || year > new Date().getFullYear()) {
                errors.push(
                    `Incorporation year ${year} is outside the supported range.`
                );
            }
        }
    }

    if (value.length >= 15) {
        const companyCode = value.slice(12, 15);

        if (!/^[A-Z]{3}$/.test(companyCode)) {
            errors.push(
                "Characters 13–15 must contain a three-letter company classification code."
            );
        } else if (!COMPANY_TYPES[companyCode]) {
            errors.push(
                `Unrecognized company classification code: ${companyCode}.`
            );
        }
    }

    if (value.length >= 21) {
        const registrationNumber = value.slice(15, 21);

        if (!/^\d{6}$/.test(registrationNumber)) {
            errors.push(
                "Characters 16–21 must contain six registration digits."
            );
        } else if (/^0+$/.test(registrationNumber)) {
            errors.push(
                "The registration number cannot be all zeros."
            );
        }
    }

    const details = {
        entity: "Company",
        listingStatus:
            value[0] === "L" ? "Listed" :
            value[0] === "U" ? "Unlisted" : "Unknown",
        industryCode:
            /^\d{5}$/.test(value.slice(1, 6))
                ? value.slice(1, 6) : "Unknown",
        state:
            STATE_CODES[value.slice(6, 8)] || "Unknown",
        incorporationYear:
            /^\d{4}$/.test(value.slice(8, 12))
                ? value.slice(8, 12) : "Unknown",
        companyType:
            COMPANY_TYPES[value.slice(12, 15)] || "Unknown",
        registrationNumber:
            /^\d{6}$/.test(value.slice(15, 21))
                ? value.slice(15, 21) : "Unknown"
    };

    return createResult(
        cin,
        "CIN",
        errors.length === 0,
        details,
        errors
    );
}

// ==========================================
// LLPIN VALIDATION
// ==========================================

function validateLLPIN(llpin) {
    const value = llpin.toUpperCase();
    const errors = [];

    // Accept both AAA-1234 and AAA1234
    if (!/^[A-Z]{3}-?\d{4}$/.test(value)) {
        errors.push(
            "Invalid LLPIN format. Expected three letters followed by a hyphen (optional) and four digits, for example AAA-1234."
        );
    }

    return createResult(
        llpin,
        "LLPIN",
        errors.length === 0,
        {
            entity: "Limited Liability Partnership",
            listingStatus: "Not applicable",
            industryCode: "Not encoded",
            state: "Not encoded in LLPIN",
            incorporationYear: "Not encoded in LLPIN",
            companyType: "Limited Liability Partnership",
            registrationNumber: "Not separately encoded"
        },
        errors
    );
}

// ==========================================
// IDENTIFIER DETECTION
// ==========================================

function validateIdentifier(identifier) {
    const value = identifier.trim();

    if (!value) return null;

    if (
        /^[A-Za-z]{3}-/.test(value) ||
        /^[A-Za-z]{3}\d/.test(value)
    ) {
        return validateLLPIN(value);
    }

    if (value.length === 21 || /^[LU]/i.test(value)) {
        return validateCIN(value);
    }

    return createResult(
        value,
        "Unknown",
        false,
        {},
        ["Unrecognized identifier. Enter a 21-character CIN or an LLPIN such as AAA-1234."]
    );
}


// ==========================================
// DISPLAY RESULTS
// ==========================================

function displayResults(results) {
    const container = document.getElementById("resultsContainer");
    const section = document.getElementById("resultsSection");

    container.replaceChildren();

    const validCount = results.filter(item => item.valid).length;
    const invalidCount = results.length - validCount;

    document.getElementById("resultSummary").textContent =
        `${results.length} checked · ${validCount} valid · ${invalidCount} invalid`;

    results.forEach(result => {
        const card = document.createElement("article");
        card.className = "result-card";

        const statusClass = result.valid ? "valid" : "invalid";
        const statusText = result.valid
            ? "Format valid"
            : "Invalid";

        const fields = result.valid
            ? Object.entries(result.details).map(([key, value]) => `
                <div class="result-item">
                    <small>${escapeHTML(formatLabel(key))}</small>
                    <strong>${escapeHTML(value)}</strong>
                </div>
            `).join("")
            : "";

        const errors = result.errors.map(error => `
            <div class="error-message">${escapeHTML(error)}</div>
        `).join("");

        card.innerHTML = `
            <div class="result-top">
                <span class="result-number">${escapeHTML(result.input)}</span>
                <span class="status ${statusClass}">${statusText}</span>
            </div>

            <div class="result-item">
                <small>Identifier type</small>
                <strong>${escapeHTML(result.type)}</strong>
            </div>

            ${result.valid ? `
                <div class="result-grid">
                    ${fields}
                </div>
                <div class="disclaimer">
                    Format validated only. MCA registration and current status have not been verified.
                </div>
            ` : errors}
        `;

        container.appendChild(card);
    });

    section.hidden = false;
}

function formatLabel(key) {
    const labels = {
        entity: "Entity type",
        listingStatus: "Listing status",
        industryCode: "Industry code",
        state: "State / Territory",
        incorporationYear: "Incorporation year",
        companyType: "Company type",
        registrationNumber: "Registration number"
    };

    return labels[key] || key;
}

// ==========================================
// INPUT COUNTER
// ==========================================

const input = document.getElementById("cinInput");
const inputCount = document.getElementById("inputCount");

function updateInputCount() {
    const count = input.value
        .split(/\r?\n/)
        .filter(line => line.trim().length > 0)
        .length;

    inputCount.textContent =
        `${count} identifier${count === 1 ? "" : "s"}`;
}

input.addEventListener("input", updateInputCount);

// ==========================================
// CHECK BUTTON
// ==========================================

document.getElementById("checkBtn").addEventListener("click", () => {
    const lines = input.value
        .split(/\r?\n/)
        .map(line => line.trim())
        .filter(Boolean);

    if (lines.length === 0) {
        alert("Please enter at least one CIN or LLPIN.");
        input.focus();
        return;
    }

    if (lines.length > MAX_IDENTIFIERS) {
        alert(`Maximum ${MAX_IDENTIFIERS} identifiers allowed per check.`);
        return;
    }

    latestResults = lines.map(validateIdentifier);

    displayResults(latestResults);
});

// ==========================================
// CLEAR BUTTON
// ==========================================

document.getElementById("clearBtn").addEventListener("click", () => {
    input.value = "";
    latestResults = [];

    updateInputCount();

    document.getElementById("resultsContainer").replaceChildren();
    document.getElementById("resultsSection").hidden = true;

    input.focus();
});

// ==========================================
// CSV EXPORT
// ==========================================

document.getElementById("exportBtn").addEventListener("click", () => {
    if (latestResults.length === 0) {
        alert("There are no results to export.");
        return;
    }

    const headers = [
        "Input",
        "Identifier Type",
        "Format Valid",
        "Entity",
        "Listing Status",
        "Industry Code",
        "State",
        "Incorporation Year",
        "Company Type",
        "Registration Number",
        "Errors"
    ];

    const rows = latestResults.map(result => {
        const details = result.details;

        return [
            result.input,
            result.type,
            result.valid ? "Yes" : "No",
            details.entity || "",
            details.listingStatus || "",
            details.industryCode || "",
            details.state || "",
            details.incorporationYear || "",
            details.companyType || "",
            details.registrationNumber || "",
            result.errors.join("; ")
        ];
    });

    const csv = [headers, ...rows]
        .map(row => row.map(value =>
            `"${String(value ?? "").replace(/"/g, '""')}"`
        ).join(","))
        .join("\r\n");

    const blob = new Blob(
        ["\uFEFF" + csv],
        { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "filesure-validation-results.csv";
    link.click();

    URL.revokeObjectURL(url);
});

// ==========================================
// INITIALIZE
// ==========================================

updateInputCount();

console.log("FileSure validation engine initialized.");

### Thinking

**Reviewing the validator**

I’m noticing the script calls `escapeHTML()` several times, but that helper isn’t defined in the pasted code. I’d add it before running; otherwise valid or invalid results will trigger a `ReferenceError`.

**Reviewed the validator**

### Worked for 4s

*Worked for 4s*

## ChatGPT

I reviewed your `app.js` code. Most of the structure is in place, including CIN validation, LLPIN validation, bulk processing and CSV export.

However, I found **one important missing function**.

### 1. Fix the missing `escapeHTML()` function

Your `displayResults()` function calls `escapeHTML()`, but that function is missing from the code you pasted.

Without it, clicking **Check identifiers** will produce a JavaScript error.

Find this section:

```javascript
// ==========================================
// DISPLAY RESULTS
// ==========================================
```

Paste the following code immediately ABOVE it:

<CodeBlock language="javascript" editable>
// ==========================================
// SAFE HTML OUTPUT
// ==========================================

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}
</CodeBlock>

Save using `Ctrl + S`.

### 2. Test your application

Paste these four identifiers into your browser:

```text
L17110MH1973PLC019786
AAA-1234
X17110MH1973PLC019786
ABC-12
```

Expected results:

| Identifier | Expected result |
|---|---|
| L17110MH1973PLC019786 | Format valid |
| AAA-1234 | Format valid |
| X17110MH1973PLC019786 | Invalid |
| ABC-12 | Invalid LLPIN |

### 3. One important improvement still required

Before submitting to FileSure, we'll need to improve:
- Official CIN classification mappings.
- NIC industry-code validation.
- Accurate state and historical state-code handling.
- LLPIN validation rules.
- Very long input handling.
- Automated test coverage.

I don't want you submitting a checker that accepts incorrect information.

**Next:** Run the four tests and send me a screenshot of the browser results. We'll verify the actual output before adding more features.

## You

done upto expected results

### Thinking

**Correcting validation assumptions**

I’m noting that the current mappings may include unsupported or questionable codes, especially organization types and state abbreviations. I’d pause further edits, verify official mappings, and avoid treating industry codes as fully validated by regex alone.

**Corrected validation assumptions**

### Thinking

**Planning final checks**

I’m preparing a concise follow-up: verify the complete official company-type mapping, correct state abbreviations, strengthen length and character validation, and test exports plus edge cases before making further edits.

**Refining code mappings**

I’m tightening the patch by preserving supported organization types, correcting questionable descriptions, and replacing uncertain state abbreviations with verified values. I’ll also ensure validation rejects malformed input consistently, then retest normal, short, invalid, and export-related cases.

### Thinking

**Searched 21 websites**

### Worked for 13s

*Worked for 13s*

## ChatGPT

Good progress. If all four test cases are displaying the expected results, our first functional milestone is complete.

Now let's move beyond basic functionality. FileSure will assess accuracy, so we need to make sure our decoder doesn't confidently display incorrect company information.

**Next milestone: improve validation accuracy and reliability.**

## Step 8 — Correct the company classification mappings

I checked the CIN structure against the Government of India's MCA metadata and the Ministry of Statistics' CIN documentation.

I found two issues worth fixing:

- `FLC` and `FTC` descriptions in our code need more precise wording.
- `GLC` should not be accepted as a recognized code without supporting documentation.

The government documentation identifies these codes: <Cite refs={["turn785830search38","turn785830search35"]}/>.

### 8A. Replace `COMPANY_TYPES`

In `js/app.js`, find `const COMPANY_TYPES` and replace that entire section with:

<CodeBlock language="javascript" editable>
const COMPANY_TYPES = {
    PLC: "Public Limited Indian Non-Government Company",
    PTC: "Private Limited Indian Non-Government Company",
    OPC: "One Person Company",
    GOI: "Union Government Company",
    SGC: "State Government Company",
    FLC: "Foreign Public Limited Company Incorporated in India",
    FTC: "Foreign Private Limited Company Incorporated in India",
    NPL: "Section 8 / Non-Profit Company",
    ULL: "Unlimited Liability Public Company",
    ULT: "Unlimited Liability Private Company",
    GAP: "Guarantee and Association Public Company",
    GAT: "Guarantee and Association Private Company"
};
</CodeBlock>

OPC is retained because it is supported by CIN examples and government-related documentation. <Cite refs={["turn997319search36","turn997319search37"]}/>

### 8B. Correct state codes

Our existing mapping also needs review. For example, commonly documented codes include:

| State | Code |
|---|---|
| Chhattisgarh | CT |
| Telangana | TG |
| Uttarakhand | UT |
| Odisha | OR |

Our previous code used CG, TS and UK for these states. <Cite refs={["turn997319search9","turn997319search39"]}/>

Add the corrected codes and don't assume unverified aliases are valid.

### 8C. Save and refresh

Press `Ctrl + S` and refresh your browser.

---

## What comes next?

<list connector="solid" marker="number" gap={2}>
  <list-item>**Automated testing:** Test 20+ valid and invalid identifiers.</list-item>
  <list-item>**NIC validation:** Validate industry codes against the appropriate NIC catalogue.</list-item>
  <list-item>**UI improvement:** Better result cards, error explanations and mobile layout.</list-item>
  <list-item>**GitHub:** Publish your repository and README.</list-item>
  <list-item>**Deployment:** Publish the live website using GitHub Pages.</list-item>
  <list-item>**Interview preparation:** Demonstrate the architecture, AI mistakes and corrections.</list-item>
</list>

**Your next action:** Make the two mapping corrections and tell me when saved.

I can also help run a final submission-readiness review before the deadline.

<SuggestAutomation label="Review project before submission" emoji="🔍"/>

## You

done until 8C

### Thinking

**Correcting state mappings**

I’m updating the mapping before testing: Chhattisgarh uses `CT`, Telangana uses `TG`, and Uttarakhand uses `UT`. I’ll then test one valid-looking CIN and several malformed inputs.

**Testing corrected mappings**

I’m moving to validation now. I’ll test synthetic 21-character CINs using `CT`, `TG`, `UR`, and `MH`, plus an invalid `ZZ` state code, confirming each result and error message.

### Thinking

**Searched 8 websites**

### Worked for 6s

*Worked for 6s*

## ChatGPT

Excellent. Now we move to **Step 9 — Automated Testing**.

This is important because FileSure will test tricky CINs, invalid inputs and edge cases.

## 9A. Test the state-code corrections

Open your browser and paste these test identifiers:

```text
L17110MH1973PLC019786
U12345CT2020PTC123456
U12345TG2020PTC123456
U12345UR2020PTC123456
U12345ZZ2020PTC123456
```

These are format-testing examples, not claims of actual MCA registrations.

Expected results:

| State code | Expected result |
|---|---|
| MH | Maharashtra |
| CT | Chhattisgarh |
| TG | Telangana |
| UR | Uttarakhand |
| ZZ | Invalid state code |

## 9B. Test LLPIN and error handling

Now replace the input with:

```text
AAA-1234
ABC-12
ABC-12345
123-ABCD
```

Expected results:

- AAA-1234 → Valid format
- ABC-12 → Invalid
- ABC-12345 → Invalid
- 123-ABCD → Invalid

## 9C. Test empty input

1. Click Clear input.
2. Leave the input box empty.
3. Click Check identifiers.

Expected: A message asking you to enter at least one identifier.

---

<badge color="success">Testing milestone</badge>

**One important limitation:** Our current checker still doesn't validate the five-digit NIC code against the official NIC catalogue. We'll address that separately rather than pretending every five-digit number is a valid industry code.

Official references:
- <Link ref="turn296949search24" title="MCA CIN metadata"/>
- <Link ref="turn296949search27" title="MCA SPICe+ NIC code instructions"/>
- <Link ref="turn296949search7" title="MCA Find CIN service"/>

**Send me your test results or a screenshot.** Next, we'll build a proper automated test suite so you can demonstrate reliability during your interview.

## You

## Identity checker

Enter one or more identifiers, one per line.

**BULK CHECK**

**CIN / LLPIN NUMBERS**

5 identifiers**Clear input**

**Check identifiers→**

Your input is processed locally in your browser.

## Validation results

5 checked · 1 valid · 4 invalid

**Export CSV**

**L17110MH1973PLC019786Format valid**

Identifier type**CIN**

Entity type**Company**

Listing status**Listed**

Industry code**17110**

State / Territory**Maharashtra**

Incorporation year**1973**

Company type**Public Limited Indian Non-Government Company**

Registration number**019786**

Format validated only. MCA registration and current status have not been verified.

**U12345CT2020PTC123456Invalid**

Identifier type**CIN**

Unknown state code: CT.

**U12345TG2020PTC123456Invalid**

Identifier type**CIN**

Unknown state code: TG.

**U12345UR2020PTC123456Invalid**

Identifier type**CIN**

Unknown state code: UR.

**U12345ZZ2020PTC123456Invalid**

Identifier type**CIN**

Unknown state code: ZZ.

## Understanding corporate identifiers

### CIN

A 21-character Corporate Identity Number assigned to Indian companies.

### LLPIN

A Limited Liability Partnership Identification Number.

This tool checks identifier structure and decodes available information. It does not confirm official MCA registration or current company status.

FileSure CIN CheckerBuilt for

### Thinking

**Searched 10 websites**

### Worked for 4s

*Worked for 4s*

## ChatGPT

Your test output reveals an important issue: **the state-code correction did not work as intended.**

The original CIN is decoding correctly, but all four additional examples are being rejected.

Also, I need to correct my earlier guidance: I gave you unverified replacements (`CT`, `TG`, `UR`). We should not change official identifier rules based on assumptions.

Let's fix this properly before adding more features.

## Step 9D — Correct the test cases

The official MCA state abbreviation table confirms:

| State | Correct code |
|---|---|
| Chhattisgarh | CG |
| Telangana | TS |
| Uttarakhand | UK |
| Odisha | OD |

<Cite refs={["turn350524search24","turn350524search29"]}/>

The examples you tested used `CT`, `TG` and `UR`, which are not the codes in that MCA table.

### 1. Open `js/app.js`

Inside `STATE_CODES`, make sure these entries exist:

```javascript
CG: "Chhattisgarh",
TS: "Telangana",
UK: "Uttarakhand",
OD: "Odisha",
```

Keep `OR` as a legacy Odisha alias if you want to support older identifiers.

### 2. Test again

Paste these five examples:

```text
L17110MH1973PLC019786
U12345CG2020PTC123456
U12345TS2020PTC123456
U12345UK2020PTC123456
U12345ZZ2020PTC123456
```

Expected:

<box border radius="lg" padding={3} gap={2}>
  {#each [{code:"MH",state:"Maharashtra",valid:true},{code:"CG",state:"Chhattisgarh",valid:true},{code:"TS",state:"Telangana",valid:true},{code:"UK",state:"Uttarakhand",valid:true},{code:"ZZ",state:"Unknown state code",valid:false}] as item}
    <row align="center" justify="between">
      <box gap={0}>
        **{item.code}**
        <text color="secondary" size="xs">{item.state}</text>
      </box>
      <badge color={item.valid?"success":"danger"}>{item.valid?"Expected valid":"Expected invalid"}</badge>
    </row>
  {/each}
</box>

These are structural test cases, not verified MCA company records.

**Research source:** <Link ref="turn350524search24" title="MCA state abbreviation table"/>.

### Next milestone

Once these tests pass, we'll create a proper automated test suite with at least 20 test cases. This will help demonstrate that you understand and can verify your AI-generated code.

## You

## Identity checker

Enter one or more identifiers, one per line.

**BULK CHECK**

**CIN / LLPIN NUMBERS**

5 identifiers**Clear input**

**Check identifiers→**

Your input is processed locally in your browser.

## Validation results

5 checked · 4 valid · 1 invalid

**Export CSV**

**L17110MH1973PLC019786Format valid**

Identifier type**CIN**

Entity type**Company**

Listing status**Listed**

Industry code**17110**

State / Territory**Maharashtra**

Incorporation year**1973**

Company type**Public Limited Indian Non-Government Company**

Registration number**019786**

Format validated only. MCA registration and current status have not been verified.

**U12345CG2020PTC123456Format valid**

Identifier type**CIN**

Entity type**Company**

Listing status**Unlisted**

Industry code**12345**

State / Territory**Chhattisgarh**

Incorporation year**2020**

Company type**Private Limited Indian Non-Government Company**

Registration number**123456**

Format validated only. MCA registration and current status have not been verified.

**U12345TS2020PTC123456Format valid**

Identifier type**CIN**

Entity type**Company**

Listing status**Unlisted**

Industry code**12345**

State / Territory**Telangana**

Incorporation year**2020**

Company type**Private Limited Indian Non-Government Company**

Registration number**123456**

Format validated only. MCA registration and current status have not been verified.

**U12345UK2020PTC123456Format valid**

Identifier type**CIN**

Entity type**Company**

Listing status**Unlisted**

Industry code**12345**

State / Territory**Uttarakhand**

Incorporation year**2020**

Company type**Private Limited Indian Non-Government Company**

Registration number**123456**

Format validated only. MCA registration and current status have not been verified.

**U12345ZZ2020PTC123456Invalid**

Identifier type**CIN**

Unknown state code: ZZ.

## Understanding corporate identifiers

### CIN

A 21-character Corporate Identity Number assigned to Indian companies.

### LLPIN

A Limited Liability Partnership Identification Number.

This tool checks identifier structure and decodes available information. It does not confirm official MCA registration or current company status.

## ChatGPT

Excellent — your validation results are displaying correctly.

### What is working
- Bulk input: 5 identifiers processed.
- CIN format decoding: listing status, industry code, state, incorporation year, company type and registration number.
- State validation: CG, TS and UK are recognized.
- Invalid state detection: `ZZ` is correctly rejected.
- CSV export option is visible.
- Local browser processing and the MCA verification disclaimer are displayed.

**Your current result is 4 valid and 1 invalid.** One important distinction: these four are *format-valid*, not confirmed as real, registered companies. Your disclaimer correctly communicates that.

### Next step: test LLPIN validation

Before deployment, let's verify that the LLPIN logic works too.

Paste these two test inputs into your checker:

```text
AAA-1234
ABC-5678
```

Click **Check identifiers** and send me the results or a screenshot. We'll verify the LLPIN handling before moving to the next stage.
