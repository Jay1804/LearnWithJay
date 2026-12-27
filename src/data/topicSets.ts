/**
 * "Practice by topic": each topic builds 50 questions from patterns over the practice data.
 * A seed picks and orders the questions, so every new set differs but a reload rebuilds the same one.
 */
import type { Level, PracticeItem, PracticeKind } from "@/lib/types";

type Q = { level: Level; task: string; solution: string; hint: string; tests?: string; starter?: string; answerSql?: string };
export interface TopicSet { id: string; name: string; kind: PracticeKind; aliases: string[]; build: () => Q[][] }

const B: Level = "Beginner", I: Level = "Intermediate", A: Level = "Advanced";
const q = (level: Level, task: string, solution: string, hint: string): Q => ({ level, task, solution, hint });
const cross = <X, Y>(xs: X[], ys: Y[]) => xs.flatMap((x) => ys.map((y) => [x, y] as const));

// ---------- shared SQL vocabulary ----------
const REV = "quantity * unit_price";
const regions = ["North", "South", "East", "West"];
const categories = ["Electronics", "Furniture", "Stationery"];
const products = ["Chair", "Desk", "Headphones", "Laptop", "Notebook", "Pen Set", "Phone"];
const customers = ["Aarav", "Diya", "Isha", "Kabir", "Meera", "Neil", "Rohan", "Sana", "Tara", "Vikram"];
const departments = ["Analytics", "Engineering", "Finance", "HR", "Sales"];
const dims = ["region", "category", "product", "customer"];
const measures = [
  { name: "revenue", sql: `SUM(${REV})`, words: "total revenue" },
  { name: "units", sql: "SUM(quantity)", words: "total units sold" },
  { name: "orders", sql: "COUNT(*)", words: "number of orders" },
  { name: "avg_value", sql: `ROUND(AVG(${REV}), 2)`, words: "average order value (2 decimals)" },
];
const MONTH = "strftime('%Y-%m', order_date)";
const by = (dim: string, m: (typeof measures)[number], where = "") => `SELECT ${dim}, ${m.sql} AS ${m.name}\nFROM orders${where}\nGROUP BY ${dim}`;

// ---------- SQL topics ----------
const filtering = (): Q[][] => {
  const pick = "SELECT order_id, customer, product\nFROM orders\nWHERE ";
  const make = (level: Level, words: string, cond: string, hint = "Put the condition in WHERE.") =>
    q(level, `Return order_id, customer and product for orders ${words}.`, pick + cond + ";", hint);
  return [
    regions.map((r) => make(B, `from the ${r} region`, `region = '${r}'`)),
    categories.map((c) => make(B, `in the ${c} category`, `category = '${c}'`)),
    products.map((p) => make(B, `for the product ${p}`, `product = '${p}'`)),
    cross(products, regions).map(([p, r]) => make(I, `for ${p} from the ${r} region`, `product = '${p}' AND region = '${r}'`, "Combine two conditions with AND.")),
    [1, 2, 3, 4].map((n) => make(B, `with a quantity greater than ${n}`, `quantity > ${n}`)),
    [200, 1000, 5000, 8000, 20000, 40000].map((n) => make(B, `with a unit price above ${n}`, `unit_price > ${n}`)),
    cross(regions, categories).map(([r, c]) => make(I, `from ${r} in the ${c} category`, `region = '${r}' AND category = '${c}'`, "Combine two conditions with AND.")),
    customers.map((c) => make(I, `placed by ${c} with quantity of at least 3`, `customer = '${c}' AND quantity >= 3`, "Combine two conditions with AND.")),
    [["North", "South"], ["East", "West"], ["North", "East"]].map(([a, b]) => make(I, `from ${a} or ${b} worth more than 20000`, `region IN ('${a}', '${b}') AND ${REV} > 20000`, "IN matches a list; order value is quantity * unit_price.")),
    ["A%", "%a", "%an%", "R%"].map((p) => make(A, `where the customer name matches the pattern ${p} and the date is in the second half of 2024`, `customer LIKE '${p}' AND order_date >= '2024-07-01'`, "Use LIKE and compare the date as text.")),
  ];
};

const grouping = (): Q[][] => [
  cross(dims, measures).map(([d, m]) => q(B, `Return each ${d} with its ${m.words}.`, by(d, m) + ";", `GROUP BY ${d}.`)),
  cross(regions, measures).map(([r, m]) => q(I, `For the ${r} region only, return each product with its ${m.words}.`, by("product", m, `\nWHERE region = '${r}'`) + ";", "Filter rows with WHERE before grouping.")),
  cross(dims, measures.slice(0, 3)).map(([d, m]) => q(I, `Return each ${d} with its ${m.words}, highest first, breaking ties by ${d}.`, `${by(d, m)}\nORDER BY ${m.name} DESC, ${d};`, "ORDER BY the aggregate, then the name.")),
  cross(["product", "customer"], [8, 10, 14, 17]).map(([d, n]) => q(A, `Return each ${d} that has more than ${n} orders, with the number of orders.`, `${by(d, measures[2])}\nHAVING COUNT(*) > ${n};`, "HAVING filters groups.")),
  cross(categories, dims.filter((d) => d !== "category")).filter(([c, d]) => c !== "Stationery" || d !== "customer").map(([c, d]) => q(A, `For the ${c} category, return each ${d} with revenue above 5000.`, `${by(d, measures[0], `\nWHERE category = '${c}'`)}\nHAVING ${measures[0].sql} > 5000;`, "Use both WHERE and HAVING.")),
  cross(categories, measures).map(([c, m]) => q(I, `For the ${c} category only, return each region with its ${m.words}.`, by("region", m, `\nWHERE category = '${c}'`) + ";", "Filter rows with WHERE before grouping.")),
];

const windows = (): Q[][] => [
  cross(regions, measures.slice(0, 3)).map(([r, m]) => q(A, `For the ${r} region, return month, ${m.words} and its running total (running).`, `SELECT ${MONTH} AS month, ${m.sql} AS ${m.name},\n       SUM(${m.sql}) OVER (ORDER BY ${MONTH}) AS running\nFROM orders\nWHERE region = '${r}'\nGROUP BY month\nORDER BY month;`, "Filter first, then SUM(...) OVER (ORDER BY month).")),
  cross(regions, measures.slice(0, 3)).map(([r, m]) => q(I, `Within the ${r} region, rank each product by ${m.words} (highest is rank 1). Return product, ${m.name} and rnk.`, `SELECT product, ${m.sql} AS ${m.name},\n       RANK() OVER (ORDER BY ${m.sql} DESC) AS rnk\nFROM orders\nWHERE region = '${r}'\nGROUP BY product;`, "Filter, group, then rank.")),
  customers.map((c) => q(I, `For ${c}'s orders, return order_id, order_date, value and the running total of value in date order (ties by order_id).`, `SELECT order_id, order_date, ${REV} AS value,\n       SUM(${REV}) OVER (ORDER BY order_date, order_id) AS running\nFROM orders\nWHERE customer = '${c}';`, "SUM(...) OVER (ORDER BY order_date, order_id).")),
  cross(dims, measures.slice(0, 3)).map(([d, m]) => q(I, `Rank each ${d} by ${m.words} (highest is rank 1). Return ${d}, ${m.name} and rnk.`, `SELECT ${d}, ${m.sql} AS ${m.name},\n       RANK() OVER (ORDER BY ${m.sql} DESC) AS rnk\nFROM orders\nGROUP BY ${d};`, "RANK() OVER (ORDER BY the aggregate DESC).")),
  cross(dims, measures.slice(0, 3)).map(([d, m]) => q(I, `Return each ${d}, its ${m.words} and its percentage share of the grand total (column pct, 2 decimals).`, `SELECT ${d}, ${m.sql} AS ${m.name},\n       ROUND(100.0 * ${m.sql} / SUM(${m.sql}) OVER (), 2) AS pct\nFROM orders\nGROUP BY ${d};`, "SUM(aggregate) OVER () gives the grand total.")),
  measures.slice(0, 3).map((m) => q(A, `By month, return month, ${m.words} and its running total (running).`, `SELECT ${MONTH} AS month, ${m.sql} AS ${m.name},\n       SUM(${m.sql}) OVER (ORDER BY ${MONTH}) AS running\nFROM orders\nGROUP BY month\nORDER BY month;`, "SUM(...) OVER (ORDER BY month).")),
  measures.slice(0, 3).map((m) => q(A, `By month, return month, ${m.words} and the change from the previous month (change).`, `SELECT ${MONTH} AS month, ${m.sql} AS ${m.name},\n       ${m.sql} - LAG(${m.sql}) OVER (ORDER BY ${MONTH}) AS change\nFROM orders\nGROUP BY month\nORDER BY month;`, "LAG() reads the previous row.")),
  cross([["region", "product"], ["region", "customer"], ["category", "product"], ["region", "category"]], [1, 2]).map(([[g, d], n]) => q(A, `Find the top ${n} ${d}(s) by revenue within each ${g}. Return ${g}, ${d} and revenue, using DENSE_RANK.`, `SELECT ${g}, ${d}, revenue\nFROM (\n    SELECT ${g}, ${d}, SUM(${REV}) AS revenue,\n           DENSE_RANK() OVER (PARTITION BY ${g} ORDER BY SUM(${REV}) DESC) AS rk\n    FROM orders\n    GROUP BY ${g}, ${d}\n) t\nWHERE rk <= ${n};`, `DENSE_RANK() OVER (PARTITION BY ${g} ORDER BY ...).`)),
  departments.map((d) => q(B, `Number the employees of ${d} from highest to lowest salary (ties by emp_id). Return name, salary and rn.`, `SELECT name, salary,\n       ROW_NUMBER() OVER (ORDER BY salary DESC, emp_id) AS rn\nFROM employees\nWHERE department = '${d}';`, "ROW_NUMBER() OVER (ORDER BY ...).")),
  ["AVG", "MAX", "MIN", "SUM", "COUNT"].map((f) => q(B, `For every employee return name, department, salary and the department ${f} of salary (column dept_value${f === "AVG" ? ", 2 decimals" : ""}).`, `SELECT name, department, salary,\n       ${f === "AVG" ? "ROUND(AVG(salary) OVER (PARTITION BY department), 2)" : `${f}(salary) OVER (PARTITION BY department)`} AS dept_value\nFROM employees;`, "PARTITION BY department, without GROUP BY.")),
  departments.map((d) => q(I, `In ${d}, show each employee's name, hire_date, salary and the salary of the person hired just before them (prev_salary).`, `SELECT name, hire_date, salary,\n       LAG(salary) OVER (ORDER BY hire_date) AS prev_salary\nFROM employees\nWHERE department = '${d}';`, "LAG(salary) OVER (ORDER BY hire_date).")),
  [2, 3, 4, 5].map((n) => q(I, `Split all employees into ${n} salary groups with NTILE (highest first, ties by emp_id). Return name, salary and grp.`, `SELECT name, salary,\n       NTILE(${n}) OVER (ORDER BY salary DESC, emp_id) AS grp\nFROM employees;`, "NTILE(n) OVER (ORDER BY ...).")),
];

const subqueries = (): Q[][] => {
  const orders = "SELECT order_id, customer, product\nFROM orders\nWHERE ";
  return [
    cross(["region", "category"], [">", "<"]).flatMap(([col, op]) => (col === "region" ? regions : categories).map((v) => q(B, `Return order_id, customer and product for orders whose value is ${op === ">" ? "above" : "below"} the average order value of the ${v} ${col}.`, `${orders}${REV} ${op} (SELECT AVG(${REV}) FROM orders WHERE ${col} = '${v}');`, "Put the average in a subquery inside WHERE."))),
    cross(categories, regions).map(([c, r]) => q(I, `Return the distinct customers who bought from the ${c} category and have also ordered in the ${r} region.`, `SELECT DISTINCT customer\nFROM orders\nWHERE category = '${c}'\n  AND customer IN (SELECT customer FROM orders WHERE region = '${r}');`, "customer IN (SELECT ...).")),
    products.map((p) => q(I, `Return order_id, customer and quantity for ${p} orders with more units than the average ${p} order.`, `SELECT order_id, customer, quantity\nFROM orders\nWHERE product = '${p}'\n  AND quantity > (SELECT AVG(quantity) FROM orders WHERE product = '${p}');`, "Average the same product in a subquery.")),
    departments.map((d) => q(B, `Return name, department and salary of employees earning more than the average salary of ${d}.`, `SELECT name, department, salary\nFROM employees\nWHERE salary > (SELECT AVG(salary) FROM employees WHERE department = '${d}');`, "The subquery returns one number.")),
    departments.map((d) => q(I, `Return the name and salary of the highest paid employee(s) in ${d}.`, `SELECT name, salary\nFROM employees\nWHERE department = '${d}'\n  AND salary = (SELECT MAX(salary) FROM employees WHERE department = '${d}');`, "Compare salary with a MAX subquery.")),
    cross(products, [1, 3]).map(([p, n]) => q(I, `Return the distinct customers who bought ${p} with a quantity of at least ${n}, using IN with a subquery.`, `SELECT DISTINCT customer\nFROM orders\nWHERE order_id IN (SELECT order_id FROM orders WHERE product = '${p}' AND quantity >= ${n});`, "WHERE order_id IN (SELECT ...).")),
    cross(regions, ["Electronics", "Furniture"]).map(([r, c]) => q(A, `Return ${r} orders in ${c} whose value is above that same customer's average order value (order_id, customer).`, `SELECT o.order_id, o.customer\nFROM orders o\nWHERE o.region = '${r}' AND o.category = '${c}'\n  AND o.quantity * o.unit_price > (SELECT AVG(quantity * unit_price) FROM orders i WHERE i.customer = o.customer);`, "A correlated subquery refers to the outer row.")),
    cross(dims, measures.slice(0, 3)).map(([d, m]) => q(A, `Return each ${d} whose ${m.words} is above the average across all ${d}s (name and value).`, `SELECT ${d}, ${m.name}\nFROM (${by(d, m)}) t\nWHERE ${m.name} > (SELECT AVG(${m.name}) FROM (${by(d, m)}) u);`, "Use a grouped subquery in FROM, and again for the average.")),
  ];
};

const joins = (): Q[][] => {
  const op = "FROM orders o\nJOIN products p ON o.product = p.product";
  const or = "FROM orders o\nJOIN regions r ON o.region = r.region";
  const suppliers = ["Acme", "Zenith", "Orbit"];
  return [
    products.map((x) => q(B, `For orders of ${x}, return order_id, customer and the supplier (join orders to products).`, `SELECT o.order_id, o.customer, p.supplier\n${op}\nWHERE o.product = '${x}';`, "JOIN products ON the product column.")),
    cross(products, regions).map(([x, y]) => q(A, `For ${x} orders in ${y}, return order_id, supplier and region manager.`, `SELECT o.order_id, p.supplier, r.manager\nFROM orders o\nJOIN products p ON o.product = p.product\nJOIN regions r ON o.region = r.region\nWHERE o.product = '${x}' AND o.region = '${y}';`, "Join both lookup tables.")),
    cross(suppliers, regions).map(([v, x]) => q(I, `For supplier ${v} in ${x}, return each product with its total units sold.`, `SELECT o.product, SUM(o.quantity) AS units\n${op}\nWHERE p.supplier = '${v}' AND o.region = '${x}'\nGROUP BY o.product;`, "Join, filter, then group.")),
    regions.map((x) => q(B, `For ${x} orders, return order_id, product and the region manager.`, `SELECT o.order_id, o.product, r.manager\n${or}\nWHERE o.region = '${x}';`, "JOIN regions ON the region column.")),
    suppliers.map((s) => q(B, `Return order_id, product and quantity for items supplied by ${s}.`, `SELECT o.order_id, o.product, o.quantity\n${op}\nWHERE p.supplier = '${s}';`, "Filter on the joined table.")),
    cross(["p.supplier", "r.manager"], measures.slice(0, 3)).map(([col, m]) => q(I, `Return each ${col.slice(2)} with their ${m.words}.`, `SELECT ${col}, ${m.sql} AS ${m.name}\n${col.startsWith("p") ? op : or}\nGROUP BY ${col};`, "Join first, then GROUP BY.")),
    regions.map((x) => q(I, `Return the ${x} region's revenue, its target and the difference (gap = revenue - target).`, `SELECT r.region, SUM(o.quantity * o.unit_price) AS revenue, r.target,\n       SUM(o.quantity * o.unit_price) - r.target AS gap\n${or}\nWHERE r.region = '${x}'\nGROUP BY r.region, r.target;`, "Join to regions and aggregate.")),
    cross(suppliers, regions).map(([s, x]) => q(I, `Return the total profit ((unit_price - cost) * quantity) for supplier ${s} in ${x}, as profit.`, `SELECT SUM((o.unit_price - p.cost) * o.quantity) AS profit\n${op}\nWHERE p.supplier = '${s}' AND o.region = '${x}';`, "cost is in the products table.")),
    departments.map((d) => q(I, `For ${d} employees with a manager, return employee name and manager name.`, `SELECT e.name AS employee, m.name AS manager\nFROM employees e\nJOIN employees m ON e.manager_id = m.emp_id\nWHERE e.department = '${d}';`, "Join employees to itself.")),
    departments.map((d) => q(A, `List every ${d} employee with their manager name, keeping those without a manager.`, `SELECT e.name AS employee, m.name AS manager\nFROM employees e\nLEFT JOIN employees m ON e.manager_id = m.emp_id\nWHERE e.department = '${d}';`, "Use LEFT JOIN.")),
    categories.map((c) => q(A, `For the ${c} category, return region, manager and profit, highest profit first.`, `SELECT r.region, r.manager, SUM((o.unit_price - p.cost) * o.quantity) AS profit\nFROM orders o\nJOIN products p ON o.product = p.product\nJOIN regions r ON o.region = r.region\nWHERE o.category = '${c}'\nGROUP BY r.region, r.manager\nORDER BY profit DESC;`, "Join three tables.")),
  ];
};

const ctes = (): Q[][] => [
  cross(dims, measures).map(([d, m]) => q(I, `Using a CTE, return each ${d} whose ${m.words} is above the average ${d} (name and value).`, `WITH t AS (\n    ${by(d, m).replace(/\n/g, "\n    ")}\n)\nSELECT ${d}, ${m.name}\nFROM t\nWHERE ${m.name} > (SELECT AVG(${m.name}) FROM t);`, "Build the totals in WITH, then compare.")),
  cross(dims, [1, 2, 3]).map(([d, n]) => q(B, `Using a CTE, return the top ${n} ${d}(s) by revenue (name and revenue).`, `WITH t AS (\n    SELECT ${d}, SUM(${REV}) AS revenue FROM orders GROUP BY ${d}\n)\nSELECT ${d}, revenue\nFROM t\nORDER BY revenue DESC\nLIMIT ${n};`, "Order the CTE result and LIMIT.")),
  cross(regions, measures).map(([r, m]) => q(I, `Using a CTE of ${r} orders, return each month with its ${m.words}.`, `WITH t AS (\n    SELECT * FROM orders WHERE region = '${r}'\n)\nSELECT ${MONTH} AS month, ${m.sql} AS ${m.name}\nFROM t\nGROUP BY month\nORDER BY month;`, "Filter in the CTE, group outside.")),
  cross(categories, measures).map(([c, m]) => q(I, `Using a CTE of ${c} orders, return each region with its ${m.words}.`, `WITH t AS (\n    SELECT * FROM orders WHERE category = '${c}'\n)\nSELECT region, ${m.sql} AS ${m.name}\nFROM t\nGROUP BY region;`, "Filter in the CTE, group outside.")),
  cross(products, regions).map(([p, r]) => q(B, `Using a CTE of ${p} orders, return those from ${r} (order_id, customer, quantity).`, `WITH t AS (\n    SELECT * FROM orders WHERE product = '${p}'\n)\nSELECT order_id, customer, quantity\nFROM t\nWHERE region = '${r}';`, "Select from the CTE like a table.")),
  cross(departments, ["above", "below"]).map(([d, w]) => q(A, `With a CTE for the ${d} average salary, return ${d} employees ${w} that average (name, salary).`, `WITH a AS (\n    SELECT AVG(salary) AS avg_salary FROM employees WHERE department = '${d}'\n)\nSELECT name, salary\nFROM employees, a\nWHERE department = '${d}' AND salary ${w === "above" ? ">" : "<"} avg_salary;`, "Join the one-row CTE to employees.")),
];

const cases = (): Q[][] => {
  const label = (expr: string, hi: number, lo: number) => `CASE WHEN ${expr} >= ${hi} THEN 'High' WHEN ${expr} >= ${lo} THEN 'Medium' ELSE 'Low' END`;
  const bands = [[50000, 10000], [30000, 5000], [100000, 20000], [20000, 1000]];
  return [
    cross(regions, bands).map(([r, [h, l]]) => q(B, `For ${r} orders, return order_id and band: 'High' if value >= ${h}, 'Medium' if >= ${l}, else 'Low'.`, `SELECT order_id,\n       ${label(REV, h, l)} AS band\nFROM orders\nWHERE region = '${r}';`, "CASE WHEN ... THEN ... ELSE ... END.")),
    cross(products, bands).map(([p, [h, l]]) => q(B, `For ${p} orders, return order_id and band: 'High' if value >= ${h}, 'Medium' if >= ${l}, else 'Low'.`, `SELECT order_id,\n       ${label(REV, h, l)} AS band\nFROM orders\nWHERE product = '${p}';`, "CASE WHEN ... THEN ... ELSE ... END.")),
    cross(dims, bands).map(([d, [h, l]]) => q(I, `For each ${d}, count orders in each band (High >= ${h}, Medium >= ${l}, else Low). Return ${d}, band and orders.`, `SELECT ${d},\n       ${label(REV, h, l)} AS band,\n       COUNT(*) AS orders\nFROM orders\nGROUP BY ${d}, band;`, "GROUP BY the CASE alias too.")),
    cross(dims, regions).map(([d, r]) => q(A, `For each ${d}, return revenue from ${r} (inside) and from all other regions (outside).`, `SELECT ${d},\n       SUM(CASE WHEN region = '${r}' THEN ${REV} ELSE 0 END) AS inside,\n       SUM(CASE WHEN region <> '${r}' THEN ${REV} ELSE 0 END) AS outside\nFROM orders\nGROUP BY ${d};`, "Conditional SUM with CASE.")),
    cross(departments, [50000, 70000]).map(([d, n]) => q(B, `For ${d}, return name and level: 'Senior' if salary >= ${n}, else 'Junior'.`, `SELECT name,\n       CASE WHEN salary >= ${n} THEN 'Senior' ELSE 'Junior' END AS level\nFROM employees\nWHERE department = '${d}';`, "One WHEN and an ELSE.")),
  ];
};

const dates = (): Q[][] => {
  const parts = [["month", MONTH], ["weekday number", "strftime('%w', order_date)"], ["quarter", "(CAST(strftime('%m', order_date) AS INTEGER) + 2) / 3"]];
  return [
    Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, "0")).map((m) => q(B, `Return order_id, order_date and customer for orders placed in month ${m} of 2024.`, `SELECT order_id, order_date, customer\nFROM orders\nWHERE strftime('%m', order_date) = '${m}';`, "strftime('%m', order_date).")),
    cross(parts, measures).map(([[w, e], m]) => q(I, `Return each ${w} with its ${m.words}.`, `SELECT ${e} AS period, ${m.sql} AS ${m.name}\nFROM orders\nGROUP BY period;`, "Group by the date expression.")),
    cross(regions, parts).map(([r, [w, e]]) => q(I, `For ${r}, return revenue per ${w}.`, `SELECT ${e} AS period, SUM(${REV}) AS revenue\nFROM orders\nWHERE region = '${r}'\nGROUP BY period;`, "Filter, then group by the date part.")),
    cross(regions, ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12"]).filter(([r, m]) => !["North 01", "South 07"].includes(`${r} ${m}`)).map(([r, m]) => q(B, `Return order_id and order_date for ${r} orders in month ${m}.`, `SELECT order_id, order_date\nFROM orders\nWHERE region = '${r}' AND strftime('%m', order_date) = '${m}';`, "Combine region with strftime.")),
    departments.map((d) => q(I, `Return ${d} employees with the year they were hired (hired_year).`, `SELECT name, strftime('%Y', hire_date) AS hired_year\nFROM employees\nWHERE department = '${d}';`, "strftime('%Y', hire_date).")),
    [2019, 2020, 2021, 2022, 2023].map((y) => q(A, `Count employees per department hired before ${y}-07-01 (department, hires).`, `SELECT department, COUNT(*) AS hires\nFROM employees\nWHERE hire_date < '${y}-07-01'\nGROUP BY department;`, "Compare hire_date as text, then group.")),
  ];
};

// ---------- Python topics ----------
/** One function exercise: the answer is one expression, checked against it on several inputs. */
const fn = (level: Level, name: string, arg: string, task: string, expr: string, inputs: string, hint: string): Q => ({
  level, hint,
  task: `Write ${name}(${arg}) that ${task}.`,
  starter: `def ${name}(${arg}):\n    pass`,
  solution: `def ${name}(${arg}):\n    return ${expr}`,
  tests: `for _a in ${inputs}:\n    _e = (lambda ${arg}: ${expr})(_a)\n    _g = ${name}(_a)\n    assert _g == _e, f'${name}({_a!r}) should return {_e!r}, got {_g!r}'`,
});

const NUMS = "[[1,2,3,4,5,6], [10,15,20,25,30], [7,7,7], [-4,-1,0,2,9], [100], [12,5,8,21,30,2]]";
const WORDS = "[['apple','banana','cherry'], ['data','is','fun'], ['python'], ['sql','excel','power','bi'], ['a','bb','ccc','dddd','eeeee']]";
const TEXTS = "['data analytics', 'Python is Fun', 'level', 'SQL 2024 and Excel', 'a man a plan', 'Banana']";
const DICTS = "[{'a':1,'b':5,'c':3}, {'x':10,'y':20,'z':30,'w':5}, {'pen':12,'book':250,'bag':900}, {'n':-2,'m':0}]";

const pyLists = (): Q[][] => [
  [3, 5, 8, 10, 15, 20, 25, 30].map((k) => fn(B, `below_${k}`, "nums", `returns only the numbers smaller than ${k}`, `[n for n in nums if n < ${k}]`, NUMS, "A list comprehension with a condition.")),
  [1, 2, 3, 5, 10, 50, 100, 1000].map((k) => fn(B, `plus_${k}`, "nums", `returns every number with ${k} added`, `[n + ${k} for n in nums]`, NUMS, "Transform each item.")),
  [3, 5, 8, 10, 12, 20, 25, 50].map((k) => fn(I, `cap_at_${k}`, "nums", `replaces every number above ${k} with ${k}`, `[min(n, ${k}) for n in nums]`, NUMS, "min() of the number and the limit.")),
  [2, 3, 4, 5, 6, 7, 8, 9, 10].map((k) => fn(B, `multiples_of_${k}`, "nums", `returns only the numbers divisible by ${k}`, `[n for n in nums if n % ${k} == 0]`, NUMS, "A list comprehension with a condition.")),
  [2, 3, 4, 5, 6, 7, 10, 11, 100].map((k) => fn(B, `times_${k}`, "nums", `returns every number multiplied by ${k}`, `[n * ${k} for n in nums]`, NUMS, "Transform each item.")),
  [0, 1, 2, 5, 7, 10, 15, 20, 50].map((k) => fn(B, `count_above_${k}`, "nums", `returns how many numbers are greater than ${k}`, `sum(1 for n in nums if n > ${k})`, NUMS, "Count with sum() or a loop.")),
  [0, 2, 3, 6, 8, 12, 18, 25].map((k) => fn(I, `sum_above_${k}`, "nums", `returns the sum of the numbers greater than ${k}`, `sum(n for n in nums if n > ${k})`, NUMS, "Filter, then sum.")),
  [1, 2, 3, 4].map((k) => fn(I, `largest_${k}`, "nums", `returns the ${k} largest values, biggest first`, `sorted(nums, reverse=True)[:${k}]`, NUMS, "sorted(..., reverse=True) and a slice.")),
  [1, 2, 3, 4].map((k) => fn(I, `rotate_${k}`, "nums", `rotates the list left by ${k} positions`, `nums[${k} % len(nums):] + nums[:${k} % len(nums)]`, NUMS, "Join two slices.")),
  [2, 3, 4].map((k) => fn(A, `chunks_of_${k}`, "nums", `splits the list into pieces of length ${k} (the last may be shorter)`, `[nums[i:i + ${k}] for i in range(0, len(nums), ${k})]`, NUMS, "range() with a step.")),
  [fn(B, "total", "nums", "returns the sum of the list", "sum(nums)", NUMS, "Built-in sum()."),
   fn(B, "biggest", "nums", "returns the largest number", "max(nums)", NUMS, "Built-in max()."),
   fn(B, "smallest", "nums", "returns the smallest number", "min(nums)", NUMS, "Built-in min()."),
   fn(B, "average", "nums", "returns the average rounded to 2 decimals", "round(sum(nums) / len(nums), 2)", NUMS, "sum divided by len."),
   fn(B, "backwards", "nums", "returns the list reversed", "nums[::-1]", NUMS, "A slice with step -1."),
   fn(I, "unique_sorted", "nums", "returns the distinct values in ascending order", "sorted(set(nums))", NUMS, "set() then sorted()."),
   fn(I, "evens_then_odds", "nums", "returns the even numbers followed by the odd numbers, keeping their order", "[n for n in nums if n % 2 == 0] + [n for n in nums if n % 2]", NUMS, "Build two lists."),
   fn(I, "running_total", "nums", "returns the running total of the list", "[sum(nums[:i + 1]) for i in range(len(nums))]", NUMS, "Sum a growing slice."),
   fn(A, "differences", "nums", "returns the difference between each pair of neighbours", "[b - a for a, b in zip(nums, nums[1:])]", NUMS, "zip the list with itself shifted."),
   fn(A, "median", "nums", "returns the median value", "(sorted(nums)[(len(nums) - 1) // 2] + sorted(nums)[len(nums) // 2]) / 2", NUMS, "Sort, then take the middle one or two.")],
];

const pyStrings = (): Q[][] => [
  ["a", "e", "i", "o", "n", "l", "s", "t"].map((c) => fn(I, `remove_${c}`, "text", `removes every '${c}' (lower case only)`, `text.replace('${c}', '')`, TEXTS, "replace() with an empty string.")),
  [2, 3, 4, 5, 6, 7].map((k) => fn(I, `short_words_${k}`, "text", `returns the words shorter than ${k} characters`, `[w for w in text.split() if len(w) < ${k}]`, TEXTS, "split() and filter by len().")),
  [2, 3, 4, 5].map((k) => fn(B, `repeat_${k}`, "text", `returns the text repeated ${k} times`, `text * ${k}`, TEXTS, "Multiply a string.")),
  ["a", "e", "i", "o", "n", "l", "s", "t", "p", "y"].map((c) => fn(B, `count_${c}`, "text", `returns how many times the letter '${c}' appears, ignoring case`, `text.lower().count('${c}')`, TEXTS, "lower() then count().")),
  [1, 2, 3, 4, 5, 6, 7, 8].map((k) => fn(B, `first_${k}`, "text", `returns the first ${k} characters`, `text[:${k}]`, TEXTS, "Slicing.")),
  [1, 2, 3, 4, 5, 6, 7, 8].map((k) => fn(B, `last_${k}`, "text", `returns the last ${k} characters`, `text[-${k}:]`, TEXTS, "Negative slicing.")),
  ["-", "_", "*", ".", "+"].map((s, i) => fn(I, `join_words_${i + 1}`, "text", `joins the words with '${s}'`, `'${s}'.join(text.split())`, TEXTS, "split() then join().")),
  [2, 3, 4, 5].map((k) => fn(I, `long_words_${k}`, "text", `returns the words longer than ${k} characters`, `[w for w in text.split() if len(w) > ${k}]`, TEXTS, "split() and filter by len().")),
  [1, 2, 3, 4, 5, 7, 10, 13].map((k) => fn(A, `shift_${k}`, "text", `moves every lowercase letter ${k} places forward in the alphabet (wrapping), leaving others unchanged`, `''.join(chr((ord(c) - 97 + ${k}) % 26 + 97) if 'a' <= c <= 'z' else c for c in text)`, TEXTS, "ord() and chr() with % 26.")),
  [fn(B, "shout", "text", "returns the text in upper case", "text.upper()", TEXTS, "upper()."),
   fn(B, "title_case", "text", "capitalises each word", "text.title()", TEXTS, "title()."),
   fn(B, "word_total", "text", "returns the number of words", "len(text.split())", TEXTS, "split() then len()."),
   fn(B, "reverse_text", "text", "returns the text reversed", "text[::-1]", TEXTS, "Slice with step -1."),
   fn(I, "vowel_total", "text", "returns the number of vowels", "sum(c in 'aeiou' for c in text.lower())", TEXTS, "Loop over characters."),
   fn(I, "no_vowels", "text", "removes all vowels", "''.join(c for c in text if c.lower() not in 'aeiou')", TEXTS, "Filter characters."),
   fn(I, "digits_only", "text", "returns only the digits as a string", "''.join(c for c in text if c.isdigit())", TEXTS, "isdigit()."),
   fn(I, "reverse_words", "text", "reverses the order of the words", "' '.join(text.split()[::-1])", TEXTS, "split, reverse, join."),
   fn(I, "initials", "text", "returns the first letter of each word, in upper case", "''.join(w[0].upper() for w in text.split())", TEXTS, "Take w[0]."),
   fn(A, "longest_word", "text", "returns the longest word (the first one if tied)", "max(text.split(), key=len)", TEXTS, "max() with key=len."),
   fn(A, "distinct_letters", "text", "returns the distinct letters, lower case, sorted", "sorted({c for c in text.lower() if c.isalpha()})", TEXTS, "A set comprehension."),
   fn(A, "is_mirror", "text", "returns True if it reads the same backwards, ignoring case and spaces", "text.lower().replace(' ', '') == text.lower().replace(' ', '')[::-1]", TEXTS, "Clean first, then compare."),
   fn(A, "most_common_letter", "text", "returns the most frequent letter, lower case (alphabetically first if tied)", "max(sorted(c for c in set(text.lower()) if c.isalpha()), key=text.lower().count)", TEXTS, "Count each distinct letter.")],
  ["a", "e", "n"].map((c) => fn(I, `words_with_${c}`, "text", `returns the words that contain '${c}', ignoring case`, `[w for w in text.split() if '${c}' in w.lower()]`, TEXTS, "Use 'in' on each word.")),
];

const pyDicts = (): Q[][] => [
  [2, 3, 5, 10, 20, 30, 100, 300].map((k) => fn(B, `values_below_${k}`, "d", `returns a list of the values smaller than ${k}`, `[v for v in d.values() if v < ${k}]`, DICTS, "Loop over values().")),
  [0, 2, 4, 8, 10, 20, 100].map((k) => fn(I, `count_over_${k}`, "d", `returns how many values are greater than ${k}`, `sum(v > ${k} for v in d.values())`, DICTS, "Count True values with sum().")),
  [1, 2, 3, 5, 7, 10].map((k) => fn(I, `subtract_${k}`, "d", `returns a new dictionary with ${k} subtracted from every value`, `{key: v - ${k} for key, v in d.items()}`, DICTS, "A dict comprehension.")),
  [0, 1, 2, 4, 8, 10, 15, 20, 50, 100].map((k) => fn(B, `keys_above_${k}`, "d", `returns a list of keys whose value is greater than ${k}`, `[key for key, v in d.items() if v > ${k}]`, DICTS, "Loop over items().")),
  [2, 3, 4, 5, 6, 7, 10, 25, 100].map((k) => fn(B, `scale_${k}`, "d", `returns a new dictionary with every value multiplied by ${k}`, `{key: v * ${k} for key, v in d.items()}`, DICTS, "A dict comprehension.")),
  [1, 2, 3, 5, 7, 10, 50, 500].map((k) => fn(I, `add_${k}`, "d", `returns a new dictionary with ${k} added to every value`, `{key: v + ${k} for key, v in d.items()}`, DICTS, "A dict comprehension.")),
  [1, 3, 5, 10, 25, 30, 300, 1000].map((k) => fn(I, `keep_up_to_${k}`, "d", `keeps only the pairs with value at most ${k}`, `{key: v for key, v in d.items() if v <= ${k}}`, DICTS, "Filter inside the comprehension.")),
  [fn(B, "key_list", "d", "returns the keys as a list", "list(d)", DICTS, "list(d)."),
   fn(B, "value_total", "d", "returns the sum of the values", "sum(d.values())", DICTS, "values()."),
   fn(B, "size", "d", "returns the number of pairs", "len(d)", DICTS, "len()."),
   fn(B, "biggest_value", "d", "returns the largest value", "max(d.values())", DICTS, "max of values()."),
   fn(I, "best_key", "d", "returns the key with the largest value", "max(d, key=d.get)", DICTS, "max with key=d.get."),
   fn(I, "worst_key", "d", "returns the key with the smallest value", "min(d, key=d.get)", DICTS, "min with key=d.get."),
   fn(I, "swap", "d", "swaps keys and values", "{v: key for key, v in d.items()}", DICTS, "Reverse each pair."),
   fn(I, "sorted_keys", "d", "returns the keys sorted by their value", "sorted(d, key=d.get)", DICTS, "sorted with key."),
   fn(A, "pairs_desc", "d", "returns (key, value) tuples sorted by value, largest first", "sorted(d.items(), key=lambda p: p[1], reverse=True)", DICTS, "sorted items()."),
   fn(A, "average_value", "d", "returns the average value rounded to 2 decimals", "round(sum(d.values()) / len(d), 2)", DICTS, "sum over len.")],
  [1, 2, 3].map((k) => fn(A, `top_${k}_keys`, "d", `returns the ${k} keys with the largest values`, `sorted(d, key=d.get, reverse=True)[:${k}]`, DICTS, "Sort then slice.")),
  ["a", "p", "x", "b"].map((c) => fn(B, `has_key_${c}`, "d", `returns True if '${c}' is a key`, `'${c}' in d`, DICTS, "Use 'in'.")),
  [10, 20, 100, 1000].map((k) => fn(A, `flag_${k}`, "d", `maps each key to 'high' if its value is at least ${k}, else 'low'`, `{key: 'high' if v >= ${k} else 'low' for key, v in d.items()}`, DICTS, "A conditional expression inside the comprehension.")),
];

const pyNumbers = (): Q[][] => {
  const N = "[1, 2, 5, 10, 12, 15, 30, 97, 100]";
  return [
    [3, 4, 5, 7, 9].map((k) => fn(B, `is_multiple_of_${k}`, "n", `returns True if n is divisible by ${k}`, `n % ${k} == 0`, N, "Use %.")),
    [2, 3, 5, 6].map((k) => fn(I, `sum_multiples_${k}`, "n", `returns the sum of multiples of ${k} from 1 to n`, `sum(range(${k}, n + 1, ${k}))`, N, "range() with a step.")),
    [5, 10, 12].map((k) => fn(B, `table_of_${k}`, "n", `returns the first n multiples of ${k}`, `[${k} * i for i in range(1, n + 1)]`, N, "Loop from 1 to n.")),
    [fn(B, "square", "n", "returns n squared", "n ** 2", N, "** is power."),
     fn(B, "sum_to", "n", "returns 1 + 2 + ... + n", "n * (n + 1) // 2", N, "Loop or use the formula."),
     fn(I, "factorial", "n", "returns n factorial", "__import__('math').factorial(n)", N, "Multiply 1 to n."),
     fn(I, "digit_sum", "n", "returns the sum of the digits of n", "sum(int(c) for c in str(n))", N, "Turn n into a string."),
     fn(I, "count_divisors", "n", "returns how many numbers divide n exactly", "sum(1 for i in range(1, n + 1) if n % i == 0)", N, "Test each i up to n."),
     fn(A, "is_prime", "n", "returns True if n is prime", "n > 1 and all(n % i for i in range(2, int(n ** 0.5) + 1))", N, "Test divisors up to the square root."),
     fn(A, "primes_up_to", "n", "returns all primes up to n", "[p for p in range(2, n + 1) if all(p % i for i in range(2, int(p ** 0.5) + 1))]", N, "Reuse a primality test."),
     fn(A, "binary", "n", "returns n in binary as a string without the 0b prefix", "bin(n)[2:]", N, "bin() and slicing.")],
  ];
};

const pandas = (): Q[][] => {
  const aggs = [["sum", "total"], ["mean", "average"], ["max", "largest"], ["count", "number of"]];
  const cols = ["revenue", "quantity"];
  const make = (level: Level, name: string, words: string, expr: string): Q => ({
    level, hint: "Add revenue = quantity * unit_price, then filter or group.",
    task: `df holds the sales data. Write ${name}(df) that returns ${words}. A revenue column is already added.`,
    starter: `import pandas as pd\n\ndef ${name}(df):\n    pass\n\ndf = pd.read_csv('sales_sample.csv')\ndf['revenue'] = df.quantity * df.unit_price\nprint(${name}(df))`,
    solution: `def ${name}(df):\n    return ${expr}`,
    tests: `import pandas as _pd\n_d = _pd.read_csv('sales_sample.csv')\n_d['revenue'] = _d.quantity * _d.unit_price\n_e = (lambda df: ${expr})(_d.copy())\n_g = ${name}(_d.copy())\nassert type(_g) == type(_e) and _g == _e, f'Expected {_e!r}'[:300]`,
  });
  return [
    cross(dims, cross(aggs, cols)).map(([d, [[f, w], c]]) => make(I, `${f}_${c}_by_${d}`, `a dictionary of ${d} to the ${w} ${c}`, `df.groupby('${d}')['${c}'].${f}().round(2).to_dict()`)),
    cross(regions, cross(["category", "product", "customer"], cols)).map(([r, [d, c]]) => make(A, `${r.toLowerCase()}_${c}_by_${d}`, `for the ${r} region only, a dictionary of ${d} to the total ${c}`, `df[df.region == '${r}'].groupby('${d}')['${c}'].sum().to_dict()`)),
    cross(regions, cols).map(([r, c]) => make(B, `${c}_in_${r.toLowerCase()}`, `the total ${c} for the ${r} region as a whole number`, `int(df.loc[df.region == '${r}', '${c}'].sum())`)),
    products.map((p) => make(B, `orders_of_${p.toLowerCase().replace(" ", "_")}`, `the number of orders for ${p}`, `int((df['product'] == '${p}').sum())`)),
    cross(dims, [1, 3]).map(([d, n]) => make(A, `top_${n}_${d}s`, `a list of the top ${n} ${d}(s) by revenue`, `df.groupby('${d}').revenue.sum().nlargest(${n}).index.tolist()`)),
  ];
};

// ---------- Excel ----------
const excel = (): Q[][] => {
  const col: Record<string, string> = { region: "D", category: "F", product: "E", customer: "C" };
  const values: Record<string, string[]> = { region: regions, category: categories, product: products, customer: customers };
  const R = (c: string) => `$${c}$2:$${c}$201`;
  // answerSql computes the value the learner's Excel formula should show
  const f = (level: Level, words: string, formula: string, answerSql: string): Q => ({ ...q(level, `In sales_sample.csv (add Revenue in column I = G*H), ${words}. Type the result below.`, formula, "Columns: C customer, D region, E product, F category, G quantity, H unit_price, I revenue."), answerSql });
  const from = (where: string) => ` FROM orders WHERE ${where}`;
  return [
    dims.flatMap((d) => values[d].map((v) => f(B, `find the total revenue for ${d} ${v} with SUMIFS`, `=SUMIFS(${R("I")}, ${R(col[d])}, "${v}")`, `SELECT SUM(${REV})` + from(`${d} = '${v}'`)))),
    dims.flatMap((d) => values[d].slice(0, 4).map((v) => f(B, `count the orders for ${d} ${v} with COUNTIFS`, `=COUNTIFS(${R(col[d])}, "${v}")`, "SELECT COUNT(*)" + from(`${d} = '${v}'`)))),
    cross(regions, categories).map(([r, c]) => f(I, `find the units sold in ${r} for ${c}`, `=SUMIFS(${R("G")}, ${R("D")}, "${r}", ${R("F")}, "${c}")`, "SELECT SUM(quantity)" + from(`region = '${r}' AND category = '${c}'`))),
    products.map((p) => f(I, `find the average order value for ${p} with AVERAGEIFS`, `=AVERAGEIFS(${R("I")}, ${R("E")}, "${p}")`, `SELECT AVG(${REV})` + from(`product = '${p}'`))),
    customers.map((c) => f(I, `find the largest order value of customer ${c} with MAXIFS`, `=MAXIFS(${R("I")}, ${R("C")}, "${c}")`, `SELECT MAX(${REV})` + from(`customer = '${c}'`))),
    regions.map((r) => f(A, `list the distinct products sold in ${r}, sorted (Microsoft 365)`, `=SORT(UNIQUE(FILTER(${R("E")}, ${R("D")}="${r}")))`, "SELECT DISTINCT product" + from(`region = '${r}'`))),
    categories.map((c) => f(A, `find the customer with the most revenue in ${c} (Microsoft 365)`, `=LET(n, UNIQUE(${R("C")}), t, SUMIFS(${R("I")}, ${R("C")}, n, ${R("F")}, "${c}"), INDEX(SORTBY(n, t, -1), 1))`, "SELECT customer" + from(`category = '${c}' GROUP BY customer ORDER BY SUM(${REV}) DESC LIMIT 1`))),
  ];
};

export const topicSets: TopicSet[] = [
  { id: "sql-window", name: "SQL Window Functions", kind: "SQL", aliases: ["window", "rank", "row_number", "lag", "lead", "partition", "running total", "ntile"], build: windows },
  { id: "sql-subquery", name: "SQL Subqueries", kind: "SQL", aliases: ["subquery", "subqueries", "sub query", "nested query", "correlated"], build: subqueries },
  { id: "sql-joins", name: "SQL Joins", kind: "SQL", aliases: ["join"], build: joins },
  { id: "sql-groupby", name: "SQL Group By & Aggregation", kind: "SQL", aliases: ["group", "aggregat", "having", "sum", "count"], build: grouping },
  { id: "sql-where", name: "SQL Filtering (WHERE)", kind: "SQL", aliases: ["where", "filter", "select", "sql basic", "sql"], build: filtering },
  { id: "sql-cte", name: "SQL CTEs", kind: "SQL", aliases: ["cte", "common table", "with clause"], build: ctes },
  { id: "sql-case", name: "SQL CASE Statements", kind: "SQL", aliases: ["case", "conditional"], build: cases },
  { id: "sql-dates", name: "SQL Date Functions", kind: "SQL", aliases: ["date", "strftime", "month"], build: dates },
  { id: "py-basics", name: "Python Programming", kind: "Python", aliases: ["python", "programming", "function", "loop", "number", "basic"], build: pyNumbers },
  { id: "py-lists", name: "Python Lists", kind: "Python", aliases: ["list", "array", "comprehension"], build: pyLists },
  { id: "py-strings", name: "Python Strings", kind: "Python", aliases: ["string", "text"], build: pyStrings },
  { id: "py-dicts", name: "Python Dictionaries", kind: "Python", aliases: ["dict", "hashmap", "key value"], build: pyDicts },
  { id: "py-pandas", name: "Python pandas", kind: "Python", aliases: ["pandas", "dataframe", "data analysis"], build: pandas },
  { id: "excel", name: "Excel Formulas", kind: "Excel", aliases: ["excel", "formula", "sumifs", "countifs", "lookup", "spreadsheet"], build: excel },
];

/** Best match for what the learner typed: the longest alias found wins. */
export function findTopic(input: string): TopicSet | undefined {
  const t = input.trim().toLowerCase();
  if (t.length < 2) return;
  const exact = topicSets.find((s) => s.name.toLowerCase() === t);
  if (exact) return exact;
  // naming a language narrows the choice: "window functions in SQL" must not match Python
  const lang = /\bsql\b/.test(t) ? "SQL" : /\bpython\b/.test(t) ? "Python" : /\bexcel\b/.test(t) ? "Excel" : null;
  let best: TopicSet | undefined, score = 0;
  for (const s of topicSets.filter((x) => !lang || x.kind === lang)) for (const a of s.aliases) if (t.includes(a) && a.length > score) { best = s; score = a.length; }
  return best;
}

const ORDER = { Beginner: 0, Intermediate: 1, Advanced: 2 };

/** Small seeded random generator, so a set can be rebuilt after a reload. */
function shuffler(seed: string) {
  let a = [...seed].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) | 0, 7);
  const next = () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t ^= t + Math.imul(t ^ (t >>> 7), 61 | t); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  return <T,>(items: T[]) => { const x = [...items]; for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(next() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; };
}

export const newSeed = () => Math.random().toString(36).slice(2, 8);

/** `count` questions picked at random across the topic's patterns, easiest first. Same seed, same set. */
export function buildQuestions(set: TopicSet, seed: string, count = 50): PracticeItem[] {
  const shuffle = shuffler(seed);
  // "Python Programming" mixes numbers, lists, strings and dictionaries
  const groups = set.id === "py-basics" ? [pyNumbers, pyLists, pyStrings, pyDicts].flatMap((b) => b()) : set.build();
  const pools = shuffle(groups.map((g) => shuffle(g)));
  const picked: Q[] = [];
  for (let i = 0; picked.length < count && pools.some((g) => i < g.length); i++)
    for (const g of pools) if (g[i] && picked.length < count) picked.push(g[i]);
  const lang = set.kind === "SQL" ? "sql" : set.kind === "Python" ? "python" : "excel";
  const data = set.kind === "Excel" ? "/downloads/sales_sample.csv" : undefined;
  return picked.sort((a, b) => ORDER[a.level] - ORDER[b.level]).map((x, i) => ({
    id: `t-${set.id}-${seed}-${i + 1}`, title: `${set.name} · Question ${i + 1}`, kind: set.kind, category: "",
    level: x.level, scenario: "", task: x.task, hints: [x.hint], solution: x.solution, solutionLang: lang,
    starter: x.starter ?? (set.kind === "SQL" ? "-- write your query here\n" : ""), tests: x.tests, answerSql: x.answerSql,
    datasetFile: data, evaluation: { mode: "manual" },
  }));
}
