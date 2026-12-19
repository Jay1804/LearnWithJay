-- LearnWithJay sample practice schema (works in SQLite / PostgreSQL / MySQL with minor changes)
CREATE TABLE orders (
  order_id INT PRIMARY KEY, order_date DATE, customer VARCHAR(50), region VARCHAR(20),
  product VARCHAR(50), category VARCHAR(30), quantity INT, unit_price DECIMAL(10,2)
);
CREATE TABLE employees (
  emp_id INT PRIMARY KEY, name VARCHAR(50), department VARCHAR(30),
  salary INT, hire_date DATE, manager_id INT
);
-- Load the CSV files from /downloads into these tables using your tool's import feature, e.g.
-- SQLite:  .mode csv  /  .import sales_sample.csv orders
-- Then try: SELECT region, SUM(quantity*unit_price) AS revenue FROM orders GROUP BY region;
