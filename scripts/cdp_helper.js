const fs = require("fs");
const path = require("path");

function getCandidatePortFiles() {
  const files = [
    path.join(process.env.HOME, "Library/Application Support/Antigravity/DevToolsActivePort"),
    path.join(process.env.HOME, ".gemini/antigravity/DevToolsActivePort"),
    path.join(process.env.HOME, ".gemini/config/DevToolsActivePort")
  ];
  try {
    const brainBase = path.join(process.env.HOME, ".gemini/antigravity/brain");
    if (fs.existsSync(brainBase)) {
      for (const d of fs.readdirSync(brainBase)) {
        const pFile = path.join(brainBase, d, "DevToolsActivePort");
        if (fs.existsSync(pFile)) files.push(pFile);
      }
    }
  } catch (e) {}
  return files;
}

async function discoverDevToolsPages(possiblePortFiles = getCandidatePortFiles()) {
  const candidatePorts = [];
  const seen = new Set();

  for (const f of possiblePortFiles) {
    try {
      if (fs.existsSync(f)) {
        const lines = fs.readFileSync(f, "utf-8").trim().split("\n");
        const p = lines[0] ? lines[0].trim() : "";
        if (p && !seen.has(p)) {
          seen.add(p);
          candidatePorts.push(p);
        }
      }
    } catch (e) {}
  }

  for (const fallback of ["9222", "9229", "9333"]) {
    if (!seen.has(fallback)) {
      seen.add(fallback);
      candidatePorts.push(fallback);
    }
  }

  for (const port of candidatePorts) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json`, {
        signal: AbortSignal.timeout(800)
      });
      if (!res.ok) continue;
      const pages = await res.json();
      if (Array.isArray(pages) && pages.some(p => p.webSocketDebuggerUrl)) {
        return { port, pages };
      }
    } catch (e) {}
  }

  return null;
}

function selectPageTargets(pages) {
  const pageTargets = pages.filter(
    p => p.type === "page" && p.webSocketDebuggerUrl && !(p.url || "").startsWith("devtools://")
  );
  return pageTargets.length > 0 ? pageTargets : pages.filter(p => p.webSocketDebuggerUrl);
}

function injectIntoPage(page, jsCode) {
  return new Promise((resolve) => {
    const ws = new WebSocket(page.webSocketDebuggerUrl);
    let settled = false;
    const finish = (result) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      try { ws.close(); } catch (e) {}
      resolve(result);
    };

    const timer = setTimeout(() => finish({ ok: false, error: "timeout" }), 1500);

    ws.onopen = () => {
      ws.send(JSON.stringify({
        id: 1,
        method: "Runtime.evaluate",
        params: { expression: jsCode, returnByValue: true }
      }));
      ws.send(JSON.stringify({
        id: 2,
        method: "Page.addScriptToEvaluateOnNewDocument",
        params: { source: jsCode }
      }));
    };

    ws.onmessage = (evt) => {
      try {
        const data = JSON.parse(evt.data);
        if (data.id === 1) {
          const val = data.result && data.result.result && data.result.result.value;
          finish({ ok: Boolean(val && val.applied), value: val });
        }
      } catch (e) {
        finish({ ok: false, error: e.message });
      }
    };

    ws.onerror = (err) => {
      finish({ ok: false, error: err.message || "WebSocket error" });
    };
  });
}

async function injectIntoTargets(targets, jsCode) {
  return Promise.all(targets.map(t => injectIntoPage(t, jsCode)));
}

module.exports = {
  getCandidatePortFiles,
  discoverDevToolsPages,
  selectPageTargets,
  injectIntoTargets
};
