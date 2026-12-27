/* Runs learners' SQL and Python inside their own browser. Nothing is sent to the server.
 * A separate worker so a slow or endless program can be stopped without freezing the page. */
const SQLJS = "https://cdn.jsdelivr.net/npm/sql.js@1.13.0/dist/";
const PYODIDE = "https://cdn.jsdelivr.net/pyodide/v0.28.3/full/";

const fetchText = async (url) => {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`Could not load ${url}`);
  return r.text();
};

// ---------- SQL ----------
let sqlReady;
async function loadSql() {
  importScripts(SQLJS + "sql-wasm.js");
  const SQL = await initSqlJs({ locateFile: (f) => SQLJS + f });
  const db = new SQL.Database();
  db.run((await fetchText("/downloads/practice_setup.sql")));
  db.run("CREATE TABLE products (product TEXT, supplier TEXT, cost INT); CREATE TABLE regions (region TEXT, manager TEXT, target INT);");
  for (const [table, file] of [["orders", "sales_sample.csv"], ["employees", "employees_sample.csv"], ["products", "products.csv"], ["regions", "regions.csv"]]) {
    const [head, ...lines] = (await fetchText("/downloads/" + file)).trim().split(/\r?\n/);
    const stmt = db.prepare(`INSERT INTO ${table} VALUES (${head.split(",").map(() => "?").join(",")})`);
    for (const line of lines) stmt.run(line.split(",").map((v) => (v === "" ? null : isNaN(Number(v)) ? v : Number(v))));
    stmt.free();
  }
  const snapshot = db.export();
  db.close();
  return { SQL, snapshot };
}

/** Each run gets a fresh copy of the data, so DELETE or UPDATE never carries over. */
function query({ SQL, snapshot }, sql) {
  const db = new SQL.Database(snapshot.slice());
  try {
    const results = db.exec(sql);
    return results.length ? results[results.length - 1] : { columns: [], values: [] };
  } finally { db.close(); }
}

function sameResult(a, b, ordered) {
  if (a.columns.length !== b.columns.length || a.values.length !== b.values.length) return false;
  const norm = (rows) => {
    const out = rows.map((r) => JSON.stringify(r.map((v) => (typeof v === "number" ? Math.round(v * 100) / 100 : v))));
    return ordered ? out : out.sort();
  };
  const x = norm(a.values), y = norm(b.values);
  return x.every((row, i) => row === y[i]);
}

async function runSql({ code, solution }) {
  const env = await (sqlReady ??= loadSql());
  postMessage({ type: "ready" });
  const result = query(env, code);
  const out = { columns: result.columns, rows: result.values.slice(0, 100), total: result.values.length };
  if (solution) {
    const expected = query(env, solution);
    // order matters only when the task's solution sorts its final result
    const ordered = /order\s+by[^()]*?(limit\s+\d+)?\s*;?\s*$/i.test(solution.trim());
    out.correct = sameResult(result, expected, ordered);
    if (!out.correct) out.message = result.columns.length !== expected.columns.length ? `Expected ${expected.columns.length} column(s), got ${result.columns.length}.`
      : result.values.length !== expected.values.length ? `Expected ${expected.values.length} row(s), got ${result.values.length}.`
      : "Right shape, but some values or their order differ.";
  }
  return out;
}

/** Excel questions: the learner types the result; compare it with the value computed from the same data. */
async function runValue({ answer, answerSql }) {
  const env = await (sqlReady ??= loadSql());
  postMessage({ type: "ready" });
  const expected = query(env, answerSql).values.map((r) => r[0]);
  if (typeof expected[0] === "number" && expected.length === 1) {
    const got = Number(String(answer).replace(/[,₹$\s]/g, ""));
    return { correct: String(answer).trim() !== "" && Math.abs(got - expected[0]) <= 0.5 };
  }
  const words = (v) => [...new Set(v.map((x) => String(x).trim().toLowerCase()).filter(Boolean))].sort().join("|");
  const correct = words(String(answer).split(/[,\n;]/)) === words(expected);
  return { correct, message: correct || expected.length === 1 ? undefined : "List every item, separated by commas." };
}

// ---------- Python ----------
let pyReady;
async function loadPy() {
  importScripts(PYODIDE + "pyodide.js");
  const py = await loadPyodide({ indexURL: PYODIDE });
  for (const file of ["sales_sample.csv", "employees_sample.csv"]) py.FS.writeFile(file, await fetchText("/downloads/" + file));
  return py;
}

const lastLine = (e) => String(e.message || e).trim().split("\n").slice(-1)[0];

async function runPython({ code, tests }) {
  const py = await (pyReady ??= loadPy());
  await py.loadPackagesFromImports(code + "\n" + (tests || ""));
  postMessage({ type: "ready" });
  let stdout = "";
  const add = (s) => { if (stdout.length < 5000) stdout += s + "\n"; };
  py.setStdout({ batched: add });
  py.setStderr({ batched: add });
  const globals = py.toPy({});
  try {
    try { await py.runPythonAsync(code, { globals }); }
    catch (e) { return { stdout, error: lastLine(e), correct: tests ? false : undefined }; }
    if (!tests) return { stdout };
    try { await py.runPythonAsync(tests, { globals }); return { stdout, correct: true }; }
    catch (e) {
      const line = lastLine(e);
      return { stdout, correct: false, message: line.startsWith("AssertionError") ? line.replace(/^AssertionError:?\s*/, "") || "A test did not pass." : line };
    }
  } finally { globals.destroy(); }
}

onmessage = async (event) => {
  const msg = event.data;
  try { postMessage({ type: "result", ...(await (msg.lang === "sql" ? runSql(msg) : msg.lang === "value" ? runValue(msg) : runPython(msg))) }); }
  catch (e) { postMessage({ type: "result", error: lastLine(e), correct: msg.check ? false : undefined }); }
};
