/* ========== CSS Variables (Light/Dark) ========== */
:root {
  --bg: #f7fafc;
  --card: #ffffff;
  --text: #0f172a;
  --muted: #475569;
  --primary: #2563eb;
  --primary-foreground: #ffffff;
  --border: #e2e8f0;
  --ring: rgba(37, 99, 235, 0.35);
  --error: #b91c1c;
  --success: #166534;
  --shadow: 0 10px 20px rgba(2, 6, 23, 0.08);
}

html[data-theme="dark"] {
  --bg: #0b1220;
  --card: #0f172a;
  --text: #e5e7eb;
  --muted: #94a3b8;
  --primary: #60a5fa;
  --primary-foreground: #0b1220;
  --border: #1f2937;
  --ring: rgba(96, 165, 250, 0.35);
  --error: #fca5a5;
  --success: #86efac;
  --shadow: 0 10px 20px rgba(0, 0, 0, 0.25);
}

/* ========== Base ========== */
* { box-sizing: border-box; }
body {
  margin: 0;
  font: 16px/1.5 system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, "Helvetica Neue", Arial, "Noto Sans", "Apple Color Emoji", "Segoe UI Emoji";
  background: var(--bg);
  color: var(--text);
}

.container {
  max-width: 980px;
  padding: 24px;
  margin-inline: auto;
}

.header, .footer {
  display: flex; align-items: center; justify-content: space-between;
}

/* ========== Cards & Layout ========== */
.card {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 24px;
  box-shadow: var(--shadow);
  margin-block: 16px;
}

.feature + .feature { margin-top: 20px; }

.row { display: flex; gap: 8px; }
.row.gap { gap: 12px; }
.row.between { justify-content: space-between; }
.row.center { align-items: center; }

.grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 6px 16px;
  margin-bottom: 10px;
}
@media (min-width: 640px) {
  .grid { grid-template-columns: 200px 1fr; align-items: center; }
}

/* ========== Buttons, Inputs, Focus ========== */
.btn {
  appearance: none;
  border: 1px solid var(--border);
  background: var(--primary);
  color: var(--primary-foreground);
  padding: 10px 14px;
  border-radius: 999px;
  cursor: pointer;
  font-weight: 600;
  transition: transform 0.04s ease, box-shadow 0.2s ease;
  box-shadow: var(--shadow);
}
.btn:hover { transform: translateY(-1px); }
.btn:focus-visible {
  outline: 3px solid var(--ring);
  outline-offset: 2px;
}
.btn.btn-outline {
  background: transparent;
  color: var(--text);
}

.menu {
  position: absolute;
  list-style: none;
  margin: 8px 0 0 0;
  padding: 8px;
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 12px;
  min-width: 180px;
  box-shadow: var(--shadow);
}
.menu-item {
  width: 100%;
  border: none;
  background: transparent;
  color: var(--text);
  text-align: left;
  padding: 10px 12px;
  border-radius: 8px;
  cursor: pointer;
}
.menu-item:hover, .menu-item:focus-visible {
  background: rgba(99, 102, 241, 0.1);
  outline: none;
}

.dropdown { position: relative; display: inline-block; }

/* Counter */
.counter {
  background: rgba(148, 163, 184, 0.08);
  border: 1px dashed var(--border);
  border-radius: 14px;
  padding: 14px;
}
.count {
  font-size: 48px;
  font-weight: 800;
  margin-bottom: 8px;
}
.hint { color: var(--muted); font-size: 0.9rem; }

/* Tabs */
.tabs { display: flex; gap: 8px; margin-bottom: 12px; }
.tab {
  border: 1px solid var(--border);
  background: transparent;
  color: var(--text);
  padding: 8px 12px;
  border-radius: 10px;
  cursor: pointer;
}
.tab.active { background: rgba(99, 102, 241, 0.15); }
.tab:focus-visible { outline: 3px solid var(--ring); outline-offset: 2px; }
.tabpanel { border: 1px dashed var(--border); border-radius: 12px; padding: 12px; }

/* FAQ */
.faq { display: grid; gap: 8px; }
.faq-question {
  width: 100%;
  text-align: left;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid var(--border);
  background: transparent;
  cursor: pointer;
}
.faq-answer {
  padding: 10px 12px;
  border-left: 3px solid var(--border);
  margin-left: 6px;
}

/* Form */
input[type="text"], input[type="email"], input[type="password"] {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid var(--border);
  border-radius: 10px;
  background: transparent;
  color: var(--text);
}
input:focus-visible {
  outline: 3px solid var(--ring);
  outline-offset: 2px;
}

.checkbox { display: inline-flex; gap: 8px; align-items: center; }

.error { color: var(--error); min-height: 1.2em; margin: 2px 0 10px; }
.form-message { margin-top: 10px; font-weight: 600; }
.form-message.success { color: var(--success); }
.form-message.fail { color: var(--error); }

/* Utilities */
.hidden { display: none !important; }
.status { color: var(--muted); margin-top: 8px; }
kbd {
  background: #11182720;
  padding: 2px 6px;
  border-radius: 6px;
  border: 1px solid var(--border);
}
