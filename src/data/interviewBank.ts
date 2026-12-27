/**
 * Interview question bank. One question per line: level|question|answer  (level: B, I or A).
 * Keep "|" out of the text. Add new lines at the end of a topic so existing ids stay the same.
 */
import type { InterviewQuestion } from "@/lib/types";

const bank: Record<string, string> = {
"data-analytics": `
B|What does a data analyst do?|Collects, cleans and analyses data, then turns it into reports and recommendations that help the business decide what to do.
B|What are the four types of analytics?|Descriptive (what happened), diagnostic (why it happened), predictive (what is likely to happen) and prescriptive (what should be done).
B|What is the difference between data and information?|Data is raw facts and figures. Information is data processed and put in context so it can support a decision.
B|What is a KPI?|A Key Performance Indicator is a measurable value that shows progress towards a business goal, such as monthly recurring revenue or churn rate.
B|What is the difference between a KPI and a metric?|A metric is any measured value. A KPI is a metric tied directly to an important objective, usually with a target.
B|What is structured vs unstructured data?|Structured data fits rows and columns, like database tables. Unstructured data has no fixed schema, like emails, images and audio.
B|What is the difference between qualitative and quantitative data?|Quantitative data is numeric and measurable. Qualitative data describes categories or qualities, such as feedback comments.
B|What is data cleaning?|Fixing or removing incorrect, duplicate, missing and inconsistent data so that analysis is reliable.
B|Mean, median and mode: what is the difference?|Mean is the arithmetic average, median is the middle value when sorted, and mode is the most frequent value.
B|When would you use the median instead of the mean?|When data is skewed or has outliers, such as salaries or house prices, because the median is less affected by extreme values.
B|What is an outlier?|A value far from the rest of the data. It may be an error or a real, important event, so investigate before removing it.
B|What is a primary key?|A column or set of columns that uniquely identifies each row and cannot be null.
B|Which chart would you use to show a trend over time?|A line chart. It shows direction, seasonality and sudden changes clearly.
B|Which chart would you use to compare categories?|A bar or column chart, ideally sorted by value. Use horizontal bars when category names are long.
B|What is a dashboard?|A single view of the most important metrics and visuals, designed so users can monitor performance and spot problems quickly.
B|What is the difference between data analytics and data science?|Analytics mostly explains past and current performance to support decisions. Data science also builds predictive models and algorithms.
B|What is a data source? Give examples.|Where data comes from: databases, spreadsheets, APIs, CRM or ERP systems, web logs and surveys.
I|Describe your process for an analysis project.|Clarify the business question, identify and collect data, clean it, explore it, analyse, visualise, recommend an action and follow up on the result.
I|How do you clarify a vague request from a stakeholder?|Ask what decision it supports, who will use it, which metric matters, the time period, and what a good answer looks like.
I|How do you handle missing data?|First find out why it is missing. Then drop, fill with a suitable value, model it, or keep a missing category, and document the choice.
I|How do you detect duplicates?|Group by the fields that should be unique and count rows above one, then decide which record to keep using timestamps or completeness.
I|What is standard deviation?|A measure of how spread out values are around the mean. A small value means the data is tightly clustered.
I|What is the difference between correlation and causation?|Correlation means two variables move together. Causation means one produces the other, which usually needs an experiment or careful design to show.
I|What is sampling bias?|When the sample does not represent the population, for example surveying only active users and concluding everyone is satisfied.
I|What is a cohort analysis?|Grouping users by a shared starting point, such as signup month, and tracking behaviour over time to study retention.
I|What is funnel analysis?|Measuring how many users move through each step of a process to find where the biggest drop-off happens.
I|What is RFM segmentation?|Scoring customers on Recency, Frequency and Monetary value to group them for targeted actions.
I|What is the difference between OLTP and OLAP?|OLTP systems handle many small transactions. OLAP systems are optimised for large analytical queries over historical data.
I|What is a data warehouse?|A central store of cleaned, integrated historical data from several systems, built for reporting and analysis.
I|What is the difference between ETL and ELT?|ETL transforms data before loading it. ELT loads raw data first and transforms it inside the warehouse.
I|What is data validation?|Checking data against rules such as type, range, format and referential integrity before it is used.
I|How do you choose the right visual?|Start from the question: comparison, trend, composition, distribution or relationship. Then pick the simplest chart that answers it.
I|How would you explain a technical finding to a non-technical manager?|Lead with the conclusion and its business impact, use plain words and one clear chart, then give the recommended action.
I|What is the Pareto principle in analysis?|Roughly 80 percent of an effect often comes from 20 percent of causes, which helps decide where to focus.
I|What is seasonality?|A pattern that repeats at regular intervals. Compare with the same period last year to avoid mistaking it for a real change.
A|What is a p-value?|The probability of seeing a result at least this extreme if the null hypothesis were true. It is not the probability that the hypothesis is true.
A|What are Type I and Type II errors?|Type I is a false positive: rejecting a true null hypothesis. Type II is a false negative: failing to reject a false one.
A|What is a confidence interval?|A range of plausible values for a population parameter, built so that the method captures the true value at the stated rate, such as 95 percent.
A|How do you design an A/B test?|Define the hypothesis and primary metric, calculate sample size, randomise users, run for full business cycles, then test significance and check guardrail metrics.
A|What is Simpson's paradox?|A trend seen in several groups reverses when the groups are combined, usually because group sizes differ. Segment the data before concluding.
A|What is survivorship bias?|Analysing only the cases that remain, such as current customers, and missing what happened to those that left.
A|A metric suddenly doubled overnight. What do you do?|Check the pipeline first: duplicate loads, changed definitions, tracking changes and time zones. Only then look for a business cause.
A|How do you prioritise multiple requests?|Weigh business impact, urgency and effort, agree priorities with stakeholders and state clearly what will wait.
A|How do you ensure your analysis is reproducible?|Script the steps, keep raw data unchanged, version the code, document assumptions and definitions, and avoid manual edits.
A|What is data governance?|The policies and roles that control data quality, access, definitions, privacy and lifecycle.
A|How do you handle personally identifiable information?|Collect only what is needed, restrict access, mask or anonymise it, and follow the applicable privacy law.
A|What is customer lifetime value?|The expected profit from a customer over the whole relationship, often estimated from margin, purchase frequency and retention.
A|How do you calculate churn rate?|Customers lost in a period divided by customers at the start of the period, with a clear definition of when a customer counts as lost.
A|How do you find the root cause of a business problem?|Break the metric into its drivers, segment by dimensions, compare with a baseline, test hypotheses and use the five whys.
A|Two teams report different revenue numbers. How do you resolve it?|Compare definitions, filters, time zones and sources, reconcile at row level, then agree one documented definition.
A|What makes a recommendation actionable?|It names what to do, who should do it, the expected impact, the risks and how success will be measured.
`,
"advanced-excel": `
B|What is the difference between a formula and a function?|A formula is any expression starting with an equals sign. A function is a built-in operation such as SUM used inside a formula.
B|What are relative, absolute and mixed references?|A1 shifts when copied, $A$1 stays fixed, and $A1 or A$1 locks only the column or the row.
B|What is the difference between COUNT, COUNTA and COUNTBLANK?|COUNT counts numbers, COUNTA counts non-empty cells and COUNTBLANK counts empty cells.
B|What does the IF function do?|Returns one value when a condition is true and another when it is false.
B|How do you use SUMIFS?|SUMIFS(sum_range, criteria_range1, criteria1, ...) adds values that meet all the conditions.
B|What is the difference between SUMIF and SUMIFS?|SUMIF takes one condition with the sum range last. SUMIFS takes several conditions with the sum range first.
B|What is conditional formatting?|Formatting applied automatically when cells meet a rule, such as highlighting overdue dates or adding data bars.
B|What is data validation in Excel?|Rules that restrict what can be entered in a cell, such as a drop-down list or a date range.
B|How do you remove duplicates?|Use Data, Remove Duplicates, or the UNIQUE function to return a distinct list without changing the source.
B|What is an Excel table and why use it?|A structured range that expands automatically, supports structured references and keeps formatting and filters consistent.
B|What is Freeze Panes?|It keeps chosen rows or columns visible while scrolling.
B|How do you combine text from two cells?|Use the ampersand operator, CONCAT or TEXTJOIN. TEXTJOIN can add a delimiter and skip blanks.
B|What do TRIM and CLEAN do?|TRIM removes extra spaces. CLEAN removes non-printing characters.
B|What is Flash Fill?|A feature that detects a pattern from your example and fills the remaining cells.
B|What do TODAY and NOW return?|TODAY returns the current date; NOW returns the current date and time. Both recalculate automatically.
B|What is a named range?|A meaningful name for a cell or range, which makes formulas easier to read and maintain.
I|How does INDEX with MATCH work?|MATCH finds the position of a value and INDEX returns the item at that position. It can look left and survives inserted columns.
I|How do you do a two-way lookup?|Use INDEX with two MATCH functions, one for the row and one for the column, or nest two XLOOKUPs.
I|What does IFERROR do, and what is the risk?|It returns an alternative when a formula errors. It can also hide real mistakes, so use IFNA when only missing matches are expected.
I|What are dynamic arrays?|Formulas that return multiple values which spill into neighbouring cells, such as FILTER, SORT and UNIQUE.
I|What causes a #SPILL! error?|Something blocks the cells the result needs, such as existing data or merged cells.
I|How does the FILTER function work?|FILTER(array, include, if_empty) returns the rows that meet a condition and updates when data changes.
I|What is a pivot table?|A tool that summarises large data by grouping fields into rows, columns, values and filters without formulas.
I|Why does a pivot table not show new data?|It needs refreshing, and the source range must include the new rows. Using an Excel table as the source solves the range problem.
I|What is a calculated field in a pivot table?|A new value computed from other pivot fields, such as profit margin from profit and sales.
I|What are slicers and timelines?|Visual filter buttons for pivot tables and charts. Timelines are slicers made for dates.
I|What is the difference between merge and append in Power Query?|Merge joins tables side by side on matching keys. Append stacks tables with similar columns.
I|What does unpivot do?|Turns columns such as months into rows, giving a tidy structure that is easier to analyse.
I|How do you find values in one list that are missing from another?|Use COUNTIF or XMATCH to flag them, FILTER to list them, or a left anti join in Power Query.
I|What is Goal Seek?|A tool that changes one input until a formula reaches a target value.
I|What are data tables used for?|Showing how results change across a range of one or two inputs, which is useful for sensitivity analysis.
I|What is a combo chart?|A chart combining types, such as columns for sales and a line for margin on a secondary axis.
I|What is the difference between a volatile and non-volatile function?|Volatile functions such as OFFSET, INDIRECT and TODAY recalculate on every change, which can slow large workbooks.
I|How do you protect a worksheet?|Unlock the input cells, then turn on sheet protection with an optional password. It prevents accidents but is not strong security.
A|What does the LET function do?|Names intermediate values inside a formula, which avoids repeated calculation and improves readability.
A|What is LAMBDA?|It creates custom reusable functions using Excel formulas, without VBA.
A|What is Power Pivot?|An add-in that loads large related tables into a data model and calculates with DAX.
A|What is the Excel Data Model?|A set of related tables stored in the workbook so that one pivot table can analyse them without lookups.
A|How would you speed up a slow workbook?|Avoid whole-column and volatile formulas, reduce repeated lookups, use helper columns, move transformation to Power Query and remove unused formatting.
A|What is a parameter in Power Query?|A reusable value, such as a file path or date, that can change the query without editing its steps.
A|What is query folding?|Power Query pushes transformations back to the source system so less data is processed locally.
A|What is a macro?|Recorded or written VBA instructions that automate repetitive tasks. Workbooks with macros are saved as xlsm.
A|What is the difference between a Sub and a Function in VBA?|A Sub performs actions. A Function returns a value and can be used in a cell formula.
A|What security risk do macros carry?|They can run harmful code, so enable them only for files from trusted sources.
A|What is Solver?|An optimisation add-in that changes several inputs, subject to constraints, to maximise, minimise or hit a target.
A|How do you make a chart update as data grows?|Base it on an Excel table or a dynamic named range.
A|What are good dashboard design practices?|Put key numbers first, keep it to one screen, use consistent colours, limit chart types and separate data, calculations and presentation.
A|How do you check a complex formula?|Use Evaluate Formula, F9 on parts of it, Trace Precedents, and test with known inputs.
A|How can Copilot help in Excel, and what should you check?|It can suggest formulas, summaries and charts. Always verify ranges, logic and totals against known values.
`,
"sql": `
B|What is SQL?|Structured Query Language, used to query and manage data in relational databases.
B|What are DDL, DML, DCL and TCL?|DDL defines structure (CREATE, ALTER), DML changes data (INSERT, UPDATE), DCL controls access (GRANT) and TCL manages transactions (COMMIT, ROLLBACK).
B|What is a primary key vs a foreign key?|A primary key uniquely identifies a row. A foreign key references a key in another table to enforce a relationship.
B|What is the difference between a primary key and a unique constraint?|A table has one primary key and it cannot be null. It can have several unique constraints, which may allow nulls.
B|What is NULL?|An unknown or missing value. It is not zero or an empty string, and is tested with IS NULL.
B|Why does column = NULL return nothing?|Comparing with NULL gives unknown, not true. Use IS NULL or IS NOT NULL.
B|What does DISTINCT do?|Removes duplicate rows from the result, based on all selected columns.
B|What is the difference between DELETE, TRUNCATE and DROP?|DELETE removes chosen rows, TRUNCATE removes all rows quickly, and DROP removes the table itself.
B|What does GROUP BY do?|Groups rows with the same values so aggregate functions calculate one result per group.
B|What is the difference between COUNT(*) and COUNT(column)?|COUNT(*) counts all rows. COUNT(column) counts only rows where that column is not null.
B|What does ORDER BY do?|Sorts the result, ascending by default or descending with DESC.
B|What do IN, BETWEEN and LIKE do?|IN matches a list, BETWEEN matches an inclusive range and LIKE matches a text pattern using % and _.
B|What is an alias?|A temporary name for a column or table that makes queries shorter and results clearer.
I|What is the logical order of execution of a SELECT?|FROM and JOIN, WHERE, GROUP BY, HAVING, SELECT, DISTINCT, ORDER BY, then LIMIT.
I|UNION vs UNION ALL?|UNION removes duplicates, which costs extra work. UNION ALL keeps every row and is faster.
I|What do INTERSECT and EXCEPT return?|INTERSECT returns rows found in both results. EXCEPT returns rows in the first that are not in the second.
I|What is a self join?|Joining a table to itself, for example to match employees with their managers.
I|What is a cross join?|It returns every combination of rows from two tables.
I|What is a FULL OUTER JOIN?|It returns all rows from both tables, with NULLs where there is no match.
I|Difference between a filter in ON and in WHERE for a LEFT JOIN?|A condition in ON keeps all left rows. The same condition on the right table in WHERE drops unmatched rows, acting like an inner join.
I|How do you find rows in one table with no match in another?|Use a LEFT JOIN with a NULL check on the right key, or NOT EXISTS.
I|What is a subquery?|A query nested inside another query, used in WHERE, FROM or SELECT.
I|What is a correlated subquery?|A subquery that refers to the outer row and is logically evaluated once per row.
I|EXISTS vs IN?|EXISTS checks whether any matching row exists. IN compares a value with a list. NOT IN behaves unexpectedly if the list contains NULL.
I|What is a CTE?|A named temporary result defined with WITH, which makes complex queries readable and supports recursion.
I|What is a CASE expression?|Conditional logic inside a query that returns different values for different conditions.
I|What do COALESCE and NULLIF do?|COALESCE returns the first non-null value. NULLIF returns NULL if two values are equal, useful to avoid division by zero.
I|What is a window function?|A function that calculates across related rows using OVER, without collapsing them into one row per group.
I|What do LAG and LEAD do?|They read a value from a previous or following row, useful for period-on-period comparisons.
I|How do you calculate a running total?|SUM(amount) OVER (ORDER BY date ROWS UNBOUNDED PRECEDING).
I|What is a view?|A saved query that behaves like a virtual table, simplifying access and hiding detail.
I|How do you find duplicate records?|GROUP BY the key columns and keep groups with HAVING COUNT(*) greater than 1.
A|How do you delete duplicates but keep one row?|Number rows with ROW_NUMBER partitioned by the key in a CTE, then delete those numbered above 1, using a unique id.
A|How do you get the top 3 rows per group?|Use ROW_NUMBER or DENSE_RANK partitioned by the group and filter the rank to 3 or less in an outer query.
A|What is normalisation?|Organising tables to reduce redundancy: 1NF atomic values, 2NF no partial dependency, 3NF no transitive dependency.
A|When would you denormalise?|When read performance matters more than redundancy, as in reporting and star schemas.
A|What is an index?|A data structure that speeds up lookups, at the cost of storage and slower writes.
A|Clustered vs non-clustered index?|A clustered index determines how table rows are stored, so there is one per table. A non-clustered index is a separate structure pointing to rows.
A|What is a composite index and why does column order matter?|An index on several columns. It is most useful when queries filter on the leading columns.
A|Why might an index not be used?|A function or type conversion on the column, a leading wildcard, low selectivity or stale statistics.
A|How do you optimise a slow query?|Read the execution plan, filter early, select only needed columns, add suitable indexes, avoid unnecessary DISTINCT and check join keys.
A|What are ACID properties?|Atomicity, Consistency, Isolation and Durability, which make transactions reliable.
A|What are transaction isolation levels?|Read uncommitted, read committed, repeatable read and serializable. Higher levels prevent more anomalies but reduce concurrency.
A|What is a deadlock?|Two transactions each wait for a lock the other holds. The database cancels one, and consistent access order reduces the risk.
A|Stored procedure vs function?|A procedure can perform actions and transactions and is executed. A function returns a value and can be used inside a query.
A|What is a recursive CTE used for?|Walking hierarchies such as org charts or generating sequences, using an anchor query and a recursive part.
A|What is SQL injection and how do you prevent it?|Attackers insert SQL through user input. Use parameterised queries and least-privilege accounts.
`,
"python": `
B|What is Python?|A high-level, interpreted, dynamically typed language known for readable syntax and a large library ecosystem.
B|What are Python's basic data types?|int, float, str, bool and NoneType, plus collections such as list, tuple, dict and set.
B|What does mutable and immutable mean?|Mutable objects such as lists and dicts can change in place. Immutable ones such as str, int and tuple cannot.
B|What is a dictionary?|A collection of key and value pairs with fast lookup by key. Keys must be hashable.
B|What is the difference between == and is?|== compares values. is checks whether two names refer to the same object.
B|What is indentation used for?|It defines code blocks, so consistent spacing is part of the syntax.
B|What is the difference between a for loop and a while loop?|for iterates over a sequence. while repeats as long as a condition is true.
B|What do break, continue and pass do?|break exits the loop, continue skips to the next iteration and pass does nothing as a placeholder.
B|How do you define a function?|With def, a name and parameters. Use return to send back a value.
B|What is string slicing?|Extracting part of a sequence with start, stop and step, for example s[0:4] or s[::-1] to reverse.
B|What is an f-string?|A string prefixed with f that embeds expressions inside braces.
B|What is a module and a package?|A module is a Python file. A package is a directory of modules that can be imported.
B|What is pip?|The standard tool for installing Python packages.
I|What is a list comprehension?|A concise way to build a list, such as [x*x for x in nums if x > 0].
I|What are *args and **kwargs?|They collect extra positional arguments into a tuple and extra keyword arguments into a dict.
I|What is a lambda?|A small anonymous function with a single expression, often used as a sort key.
I|Why is a mutable default argument a problem?|The default is created once and shared between calls. Use None and create the object inside the function.
I|Shallow copy vs deep copy?|A shallow copy duplicates the outer object but shares nested objects. A deep copy duplicates everything.
I|What is the LEGB rule?|Names are looked up in Local, Enclosing, Global and then Built-in scope.
I|How does exception handling work?|try runs code, except handles errors, else runs if no error occurred and finally always runs.
I|What is a context manager?|An object used with the with statement to set up and release resources, such as closing a file automatically.
I|What do enumerate and zip do?|enumerate gives index and value pairs. zip pairs items from several iterables.
I|What is a virtual environment?|An isolated set of packages for a project, which avoids version conflicts.
I|What is NumPy and why is it fast?|A library for typed arrays whose vectorised operations run in compiled code instead of Python loops.
I|What is broadcasting?|NumPy's rules for applying operations to arrays of different but compatible shapes.
I|Series vs DataFrame?|A Series is a labelled one-dimensional array. A DataFrame is a table of Series sharing an index.
I|loc vs iloc?|loc selects by label and includes the end of a slice. iloc selects by integer position and excludes the end.
I|How does groupby work?|It splits data into groups, applies an aggregation or transformation and combines the results.
I|apply vs vectorised operations?|Vectorised operations are much faster. Use apply only when no built-in operation fits.
I|How do you remove duplicates in pandas?|drop_duplicates, with subset to choose key columns and keep to choose which row remains.
I|How do you read a large CSV efficiently?|Load only needed columns with usecols, set dtypes and process in pieces with chunksize.
I|How do you work with dates in pandas?|Convert with pd.to_datetime, then use the .dt accessor, resample and date offsets.
I|Difference between agg and transform?|agg returns one value per group. transform returns a result aligned to the original rows.
A|What is a decorator?|A function that wraps another function to add behaviour such as logging or caching without changing its code.
A|What is the difference between an iterable and an iterator?|An iterable can produce an iterator. An iterator returns items one at a time with next until exhausted.
A|What is the GIL?|The Global Interpreter Lock in standard CPython lets one thread run Python bytecode at a time, limiting CPU-bound threading. Newer free-threaded builds can disable it.
A|Threading vs multiprocessing vs asyncio?|Threads and asyncio suit I/O-bound work. Multiprocessing suits CPU-bound work by using separate processes.
A|What are the four pillars of OOP?|Encapsulation, inheritance, polymorphism and abstraction.
A|What is the difference between @staticmethod and @classmethod?|A static method receives no automatic argument. A class method receives the class and is often used for alternative constructors.
A|What are dunder methods?|Special methods such as __init__, __len__ and __eq__ that let objects work with Python syntax.
A|How does Python manage memory?|Mainly by reference counting, with a garbage collector that handles reference cycles.
A|What is a SettingWithCopyWarning?|pandas warns that you may be modifying a temporary copy. Use a single loc assignment or an explicit copy.
A|How do you reduce DataFrame memory use?|Use smaller numeric types, category for repeated strings and load only needed data.
A|What are type hints?|Optional annotations of expected types that help editors and checkers; Python does not enforce them at run time.
A|How do you test Python code?|Write small tests with pytest or unittest covering normal cases, edge cases and errors.
A|How do you connect Python to a database safely?|Use a library such as SQLAlchemy, pass values as parameters and keep credentials out of the code.
A|How do you call a REST API?|Use requests or httpx, set a timeout, check the status code and parse the JSON response.
`,
"power-bi": `
B|What is Power BI?|Microsoft's business intelligence platform for connecting to data, modelling it and sharing interactive reports.
B|What are the main components of Power BI?|Power BI Desktop for building, the Power BI Service for sharing and the mobile apps for viewing.
B|What is the difference between a report and a dashboard?|A report can have many interactive pages from one model. A dashboard is a single page in the Service with tiles pinned from reports.
B|What is Power Query in Power BI?|The data preparation tool that connects, cleans and reshapes data before it is loaded.
B|What is DAX?|Data Analysis Expressions, the formula language for measures, calculated columns and tables.
B|What is a slicer?|An on-page visual that lets users filter the data.
B|What data sources can Power BI connect to?|Excel, CSV, databases, web pages, APIs, cloud services and many others.
B|What is a fact table?|A table of events or transactions with numeric values and keys to dimensions.
B|What is a dimension table?|A table of descriptive attributes, such as product, customer or date, used to filter and group facts.
B|What is a relationship?|A link between tables on matching columns that lets filters pass from one to another.
B|What is a visual-level, page-level and report-level filter?|They limit data for one visual, one page or the whole report respectively.
B|What file types does Power BI use?|PBIX for reports, PBIT for templates and PBIP for project format suited to source control.
B|What is a card visual used for?|Showing a single key number clearly.
I|Import vs DirectQuery?|Import loads data into memory for speed and needs refresh. DirectQuery queries the source live but is usually slower and more limited.
I|What is a composite model?|A model that mixes storage modes, such as imported dimensions with a DirectQuery fact table.
I|What is cardinality?|How rows relate between tables: one-to-many, one-to-one or many-to-many.
I|What is cross-filter direction?|It controls which way filters flow. Single direction is usually safest; bidirectional can cause ambiguity.
I|What is row context?|Evaluation for the current row, as in a calculated column or an iterator.
I|What is filter context?|The set of filters from visuals, slicers and DAX that applies when a measure is evaluated.
I|What does CALCULATE do?|Evaluates an expression in a modified filter context. It is the most important DAX function.
I|SUM vs SUMX?|SUM adds one column. SUMX evaluates an expression for each row of a table and adds the results.
I|Why use DIVIDE instead of /?|DIVIDE safely handles division by zero and can return an alternative result.
I|What does ALL do?|Removes filters from a table or columns, often used for percent of total.
I|ALL vs ALLSELECTED?|ALL ignores filters on the specified data. ALLSELECTED keeps the user's outer selections.
I|Why do you need a date table?|It gives a continuous set of dates with attributes so time intelligence works correctly.
I|Give examples of time intelligence functions.|TOTALYTD, SAMEPERIODLASTYEAR, DATEADD and DATESINPERIOD.
I|What are variables in DAX?|VAR stores a value evaluated once, improving readability and performance.
I|What is the difference between merge and append?|Merge joins tables on keys. Append stacks rows from tables.
I|What is drill-down vs drill-through?|Drill-down moves through a hierarchy in a visual. Drill-through opens a detail page filtered to the selected item.
I|What are bookmarks?|Saved states of a page, such as filters and visibility, used for navigation and storytelling.
I|What is a report page tooltip?|A custom page shown on hover to give extra detail.
I|What is a workspace?|A shared area in the Service where teams store and manage reports and models.
I|How do you keep data up to date?|Configure scheduled refresh, using a data gateway for on-premises sources.
A|What is an on-premises data gateway?|Software that securely connects the cloud service to data inside your network.
A|What is row-level security?|Rules that limit which rows a user sees, defined as roles in the model and assigned in the Service.
A|What is dynamic row-level security?|A rule using USERPRINCIPALNAME so one role filters data according to who is signed in.
A|What is context transition?|CALCULATE turns the current row context into an equivalent filter context, which happens implicitly when a measure is used in an iterator.
A|What does USERELATIONSHIP do?|Activates an inactive relationship for one calculation, such as analysing by ship date instead of order date.
A|What are calculation groups?|Reusable calculation logic, such as year-to-date, applied across many measures.
A|What are field parameters?|A feature that lets users choose which fields or measures a visual shows.
A|What is incremental refresh?|Refreshing only new or changed partitions of a large table instead of all of it.
A|What is an aggregation table?|A pre-summarised table that answers common queries faster than the detailed data.
A|How do you find why a report is slow?|Use Performance Analyzer to see visual, query and render times, then examine the DAX and model.
A|How do you optimise a data model?|Use a star schema, remove unused columns, reduce high-cardinality columns, prefer measures and limit bidirectional filters.
A|What is VertiPaq?|The in-memory columnar engine that compresses imported data.
A|What is query folding and why does it matter?|Transformations are translated into a source query, which reduces data movement and speeds refresh.
A|What are deployment pipelines?|A way to promote content through development, test and production stages.
A|What is Microsoft Fabric's Direct Lake mode?|A storage mode that reads data from OneLake tables into memory without a traditional import refresh.
A|What is the difference between certified and promoted content?|Promoted is an owner's recommendation. Certified means an authorised reviewer has confirmed it meets the organisation's quality standards.
`,
"data-science-ml": `
B|What is machine learning?|Building systems that learn patterns from data to make predictions or decisions without being explicitly programmed for each case.
B|Supervised vs unsupervised learning?|Supervised learning uses labelled examples to predict a target. Unsupervised learning finds structure in unlabelled data.
B|Regression vs classification?|Regression predicts a number. Classification predicts a category.
B|What are features and labels?|Features are the input variables. The label is the value the model learns to predict.
B|Why split data into train and test sets?|To estimate how the model performs on data it has not seen.
B|What is a validation set?|Data used to choose models and settings, keeping the test set for the final check.
B|What is underfitting?|A model too simple to capture the pattern, performing poorly on both training and new data.
B|What is linear regression?|A model that predicts a number as a weighted sum of features, fitted by minimising squared errors.
B|What is logistic regression?|A classification model that passes a weighted sum through a sigmoid to give a probability.
B|What is a decision tree?|A model that splits data by feature conditions until it reaches a prediction.
B|What is a confusion matrix?|A table of true positives, false positives, true negatives and false negatives.
B|What is clustering?|Grouping similar observations without labels.
B|What is exploratory data analysis?|Examining distributions, relationships, missing values and outliers before modelling.
I|What is the bias-variance trade-off?|Simple models have high bias; complex ones have high variance. The goal is the balance that minimises error on new data.
I|What is cross-validation?|Splitting data into k folds, training on k minus one and validating on the other in turn, then averaging.
I|L1 vs L2 regularisation?|L1 (Lasso) can set coefficients to zero and select features. L2 (Ridge) shrinks them smoothly.
I|Why scale features?|Distance and gradient based methods are sensitive to magnitude. Tree models generally do not need it.
I|Normalisation vs standardisation?|Normalisation rescales to a range such as 0 to 1. Standardisation centres to mean 0 and standard deviation 1.
I|How do you encode categorical variables?|One-hot encoding for unordered categories, ordinal encoding for ordered ones and careful target encoding for many levels.
I|What is data leakage?|Information unavailable at prediction time entering training, which gives unrealistically good results.
I|How do you handle imbalanced data?|Use suitable metrics, class weights, resampling on training data only and threshold tuning.
I|Why can accuracy be misleading?|With rare positives, predicting the majority class scores highly while finding nothing useful.
I|What is the F1 score?|The harmonic mean of precision and recall.
I|What is ROC AUC?|The probability that the model ranks a random positive above a random negative, across all thresholds.
I|MAE vs RMSE?|MAE averages absolute errors. RMSE penalises large errors more heavily.
I|What is R squared?|The share of variance in the target explained by the model; adjusted R squared penalises extra features.
I|What is multicollinearity?|Strongly correlated features that make coefficients unstable. Detect it with correlations or VIF.
I|How does a random forest work?|It trains many trees on random samples and features and averages them, reducing variance.
I|Bagging vs boosting?|Bagging trains models independently and averages them. Boosting trains them in sequence to correct earlier errors.
I|How does K-means work?|It assigns points to the nearest of k centres and updates the centres until they stabilise.
I|How do you choose k in K-means?|Use the elbow method, silhouette score and whether the clusters make business sense.
I|How does k-nearest neighbours work?|It predicts from the closest training examples, so scaling and the choice of k matter.
I|What is Naive Bayes?|A probabilistic classifier that applies Bayes' theorem assuming features are independent given the class.
I|What is a support vector machine?|A model that finds the boundary with the widest margin between classes, using kernels for non-linear cases.
A|What is gradient descent?|An optimisation method that adjusts parameters step by step against the gradient of the loss.
A|What does the learning rate control?|The step size. Too high can diverge; too low makes training slow.
A|What is PCA?|A method that projects data onto uncorrelated components capturing the most variance, reducing dimensions.
A|What is the curse of dimensionality?|As dimensions grow data becomes sparse, distances lose meaning and more data is needed.
A|Grid search vs random search?|Grid search tries every combination. Random search samples them and is often more efficient.
A|How do you explain a model's predictions?|Use coefficients, permutation importance, partial dependence or SHAP values.
A|What is a neural network?|Layers of weighted sums and non-linear activations trained with backpropagation.
A|Why are activation functions needed?|Without non-linearity, stacked layers behave like a single linear model.
A|How do you reduce overfitting in neural networks?|More data, dropout, weight decay, early stopping and augmentation.
A|What is transfer learning?|Reusing a model trained on a large task and adapting it to a new one with less data.
A|What makes time series validation different?|Data must stay in time order: train on the past and test on the future.
A|What is stationarity?|A series whose statistical properties, such as mean and variance, stay stable over time.
A|What is model drift?|Performance falls because the input data or the relationship with the target changes. Monitor and retrain.
A|What is MLOps?|Practices for versioning, testing, deploying, monitoring and retraining models reliably.
A|How would you deploy a model?|Save it with its preprocessing, serve it behind an API or batch job, containerise it, log predictions and monitor quality.
`,
"generative-ai": `
B|What is generative AI?|AI that creates new content such as text, images, audio or code from patterns learned in training data.
B|What is a large language model?|A neural network trained on large amounts of text to predict the next token, which lets it generate and understand language.
B|What is a token?|A piece of text, such as a word or part of a word, that the model processes. Cost and limits are measured in tokens.
B|What is a context window?|The maximum amount of text, in tokens, the model can consider at once, including input and output.
B|What is a prompt?|The instructions and context given to a model.
B|What is prompt engineering?|Designing prompts with clear goals, context, examples and output format to get reliable results.
B|What is a system prompt?|Instructions that set the model's role and rules for the whole conversation.
B|What is zero-shot vs few-shot prompting?|Zero-shot gives only the instruction. Few-shot adds examples of the desired input and output.
B|What is a hallucination?|A confident answer that is false or unsupported by the source.
B|What does temperature control?|Randomness. Lower values give more consistent output; higher values give more varied output.
B|What is an embedding?|A numeric vector representing meaning, so that similar texts are close together.
B|What is a vector database?|A store that indexes embeddings for fast similarity search.
B|What is multimodal AI?|A model that works with more than one type of data, such as text and images.
I|What is a transformer?|A neural architecture that uses attention to relate all parts of a sequence, and underlies most modern language models.
I|What is self-attention?|Each token weighs the other tokens to decide which are relevant to its meaning.
I|What is pre-training vs fine-tuning?|Pre-training learns general ability from large data. Fine-tuning adapts the model using task-specific examples.
I|When would you choose RAG over fine-tuning?|RAG for changing or private facts with citations. Fine-tuning for consistent style, format or task behaviour.
I|Describe the steps of a RAG pipeline.|Load documents, chunk, embed, index, retrieve relevant chunks for a query, add them to the prompt and generate a cited answer.
I|Why does chunking matter?|Chunks that are too large add noise; too small lose context. Split on natural boundaries and test sizes.
I|What is cosine similarity?|A measure of how closely two vectors point in the same direction, used to compare embeddings.
I|What is hybrid search?|Combining keyword search with vector search so both exact terms and meaning are matched.
I|What is re-ranking?|A second model reorders retrieved results to put the most relevant first.
I|What is chain-of-thought prompting?|Asking the model to reason step by step before answering, which can improve complex tasks.
I|How do you get structured output?|Use a JSON schema or structured output feature, then validate and retry on failure.
I|What is tool calling?|The model returns a structured request to run a function; the application runs it and sends back the result.
I|What is an AI agent?|A system where the model chooses actions and tools in a loop until a goal is met or a limit is reached.
I|What kinds of memory can an agent have?|Short-term memory in the context window and long-term memory stored externally and retrieved when needed.
I|What is the Model Context Protocol?|An open protocol that connects AI applications to tools and data sources in a standard way.
I|What are LangChain and LangGraph?|Libraries for building LLM applications; LangGraph models agent workflows as graphs with state.
I|What is streaming?|Returning the response in pieces as it is generated, so users see output sooner.
I|How do you control LLM cost?|Choose the smallest suitable model, shorten prompts, cache, batch and limit output tokens.
I|How do you protect API keys?|Keep them in server-side secrets or environment variables, never in client code or repositories, and rotate them.
I|What is human-in-the-loop?|A person reviews or approves important outputs or actions before they take effect.
I|What is a multi-agent system?|Several agents with different roles cooperating on a task. It adds cost and complexity, so use it only when one agent is not enough.
A|How do you evaluate an LLM application?|Build a representative test set, define criteria, combine automated checks, model grading and human review, and rerun after every change.
A|How do you evaluate a RAG system?|Measure retrieval quality such as recall and precision, then answer faithfulness and relevance separately.
A|What is prompt injection?|Text in user input or retrieved content that tries to override instructions. Treat it as untrusted, limit permissions and require approval for risky actions.
A|What are guardrails?|Checks on inputs and outputs that block unsafe, off-topic or badly formed content.
A|What is LoRA?|A fine-tuning method that trains small low-rank matrices instead of all weights, saving memory and compute.
A|What is quantisation?|Storing weights at lower precision to reduce memory and speed inference, with some possible quality loss.
A|What is RLHF?|Reinforcement learning from human feedback, which aligns model behaviour with human preferences.
A|What is model distillation?|Training a smaller model to imitate a larger one.
A|What is agentic RAG?|An agent decides what to search, checks results and searches again before answering.
A|How do you handle very long documents?|Retrieve only relevant parts, summarise in stages or use a model with a larger context window.
A|What is prompt caching?|Reusing the processing of a repeated prompt prefix to lower cost and delay.
A|What do you monitor in production?|Latency, cost, errors, traces, user feedback, safety incidents and quality on sampled outputs.
A|What privacy concerns apply when using LLMs?|Sensitive data may leave your control. Check retention and training terms, minimise and mask data, and control access.
A|How do you deploy a generative AI app?|Put the model behind a server API with authentication, rate limits, timeouts, retries, logging and evaluation before release.
A|What is a knowledge cutoff and how do you work around it?|The date after which the model has no training data. Supply newer information through retrieval or tools.
`,
};

const LEVEL = { B: "Beginner", I: "Intermediate", A: "Advanced" } as const;

export const bankQuestions: InterviewQuestion[] = Object.entries(bank).flatMap(([topic, text]) =>
  text.trim().split("\n").map((line, n) => {
    const [level, question, answer] = line.trim().split("|");
    return { id: `${topic}-${n + 1}`, topic, difficulty: LEVEL[level as keyof typeof LEVEL], question, answer };
  }),
);
