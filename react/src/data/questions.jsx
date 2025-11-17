/*********************************************************************
 *  SQL 101 – Question Bank (100 questions)
 *  Drop-in replacement for src/data/questions.js
 ********************************************************************/

export const sqlQuestions = [
/* =====================  ORIGINAL 15  ===================== */
{ id: 1, level: 'Beginner', category: 'Basic Queries', question: 'Which SQL statement is used to retrieve data from a database?', options: ['GET', 'FETCH', 'SELECT', 'RETRIEVE'], correctAnswer: 'SELECT', explanation: 'SELECT retrieves data from tables.', hint: 'Most common read command' },
{ id: 2, level: 'Beginner', category: 'Basic Queries', question: 'What does SQL stand for?', options: ['Simple Query Language', 'Structured Query Language', 'Standard Query Language', 'System Query Language'], correctAnswer: 'Structured Query Language', explanation: 'SQL = Structured Query Language.', hint: 'Think "structured"' },
{ id: 3, level: 'Beginner', category: 'Filtering', question: 'Which clause filters rows?', options: ['FILTER', 'WHERE', 'HAVING', 'SORT'], correctAnswer: 'WHERE', explanation: 'WHERE filters rows before grouping.', hint: 'Row filter' },
{ id: 4, level: 'Beginner', category: 'Sorting', question: 'Descending order keyword?', options: ['SORT BY column DESC', 'ORDER BY column DESC', 'ARRANGE BY column DESC', 'SORT DESC column'], correctAnswer: 'ORDER BY column DESC', explanation: 'ORDER BY … DESC gives descending sort.', hint: 'ORDER' },
{ id: 5, level: 'Beginner', category: 'Aggregation', question: 'Function that counts rows?', options: ['COUNT()', 'SUM()', 'TOTAL()', 'NUM()'], correctAnswer: 'COUNT()', explanation: 'COUNT() returns number of rows.', hint: 'Count items' },
{ id: 6, level: 'Intermediate', category: 'Joins', question: 'Join that returns only matching rows?', options: ['LEFT JOIN', 'RIGHT JOIN', 'INNER JOIN', 'FULL JOIN'], correctAnswer: 'INNER JOIN', explanation: 'INNER JOIN keeps only matches.', hint: 'Intersection' },
{ id: 7, level: 'Intermediate', category: 'Joins', question: 'Difference between WHERE and HAVING?', options: ['No difference', 'WHERE filters groups, HAVING filters rows', 'WHERE filters rows, HAVING filters groups', 'WHERE is faster'], correctAnswer: 'WHERE filters rows, HAVING filters groups', explanation: 'WHERE → rows, HAVING → groups.', hint: 'Timing of filter' },
{ id: 8, level: 'Intermediate', category: 'Subqueries', question: 'What is a sub-query?', options: ['Slow query', 'Query inside another query', 'Query with no result', 'Query with syntax errors'], correctAnswer: 'Query inside another query', explanation: 'Sub-query = nested query.', hint: 'Nested' },
{ id: 9, level: 'Intermediate', category: 'Aggregation', question: 'Average function?', options: ['MEAN()', 'AVERAGE()', 'AVG()', 'MEDIAN()'], correctAnswer: 'AVG()', explanation: 'AVG() computes mean.', hint: 'Average' },
{ id: 10, level: 'Intermediate', category: 'Data Types', question: 'Best type for money?', options: ['FLOAT', 'DOUBLE', 'DECIMAL', 'INTEGER'], correctAnswer: 'DECIMAL', explanation: 'DECIMAL is exact.', hint: 'Exact precision' },
{ id: 11, level: 'Advanced', category: 'Window Functions', question: 'Function that gives each row a unique sequential number?', options: ['RANK()', 'ROW_NUMBER()', 'DENSE_RANK()', 'NTILE()'], correctAnswer: 'ROW_NUMBER()', explanation: 'ROW_NUMBER() is sequential & unique.', hint: 'Unique seq' },
{ id: 12, level: 'Advanced', category: 'Performance', question: 'Purpose of an index?', options: ['Look nice', 'Slow queries', 'Improve performance', 'Increase space'], correctAnswer: 'To improve query performance', explanation: 'Indexes speed retrieval.', hint: 'Speed' },
{ id: 13, level: 'Advanced', category: 'Transactions', question: 'ACID property "all or nothing"?', options: ['Atomicity', 'Consistency', 'Isolation', 'Durability'], correctAnswer: 'Atomicity', explanation: 'Atomicity = all or nothing.', hint: 'All or nothing' },
{ id: 14, level: 'Advanced', category: 'Normalization', question: 'Goal of normalization?', options: ['Increase redundancy', 'Reduce redundancy & improve integrity', 'Slow queries', 'Use more space'], correctAnswer: 'To reduce data redundancy and improve data integrity', explanation: 'Normalization removes duplication.', hint: 'Less dupes' },
{ id: 15, level: 'Advanced', category: 'CTEs', question: 'CTE stands for?', options: ['Common Table Expression', 'Complex Table Entity', 'Central Table Element', 'Combined Table Entry'], correctAnswer: 'Common Table Expression', explanation: 'CTE = Common Table Expression.', hint: 'Common temp' },

/* =====================  NEW 85 QUESTIONS  ===================== */
/* ----- Basics / SELECT ----- */
{ id: 16, level: 'Beginner', category: 'Basic Queries', question: 'Which keyword removes duplicates from result?', options: ['UNIQUE', 'DISTINCT', 'NO_DUPES', 'ONLY'], correctAnswer: 'DISTINCT', explanation: 'DISTINCT eliminates duplicate rows.', hint: 'Distinct' },
{ id: 17, level: 'Beginner', category: 'Basic Queries', question: 'How to select first 5 rows in MySQL?', options: ['SELECT FIRST 5', 'SELECT TOP 5', 'SELECT * LIMIT 5', 'SELECT 5 ROWS'], correctAnswer: 'SELECT * LIMIT 5', explanation: 'LIMIT restricts row count.', hint: 'Limit' },
{ id: 18, level: 'Beginner', category: 'Basic Queries', question: 'Which operator selects values within a range?', options: ['BETWEEN', 'IN', 'LIKE', 'EXISTS'], correctAnswer: 'BETWEEN', explanation: 'BETWEEN includes range bounds.', hint: 'Between' },
{ id: 19, level: 'Beginner', category: 'Filtering', question: 'Wildcard for "any single character"?', options: ['%', '_', '*', '?'], correctAnswer: '_', explanation: '_ = one char, % = any chars.', hint: 'Underscore' },
{ id: 20, level: 'Beginner', category: 'Filtering', question: 'Which operator tests multiple OR values concisely?', options: ['ANY', 'IN', 'ALL', 'SOME'], correctAnswer: 'IN', explanation: 'IN (…) is concise OR list.', hint: 'In list' },

/* ----- Aggregation / GROUP BY ----- */
{ id: 21, level: 'Intermediate', category: 'Aggregation', question: 'HAVING can only be used with?', options: ['WHERE clause', 'GROUP BY clause', 'ORDER BY clause', 'JOIN'], correctAnswer: 'GROUP BY clause', explanation: 'HAVING filters groups after GROUP BY.', hint: 'Groups' },
{ id: 22, level: 'Intermediate', category: 'Aggregation', question: 'Function that gives middle value of sorted list?', options: ['AVG()', 'MID()', 'MEDIAN()', 'PERCENTILE_CONT(0.5)'], correctAnswer: 'PERCENTILE_CONT(0.5)', explanation: 'PERCENTILE_CONT(0.5) computes median in ANSI SQL.', hint: 'Percentile' },
{ id: 23, level: 'Intermediate', category: 'Aggregation', question: 'Which group function ignores NULLs?', options: ['COUNT(*)', 'COUNT(column)', 'SUM()', 'All of the above'], correctAnswer: 'All of the above', explanation: 'All aggregate fns ignore NULLs except COUNT(*).', hint: 'NULL skip' },

/* ----- JOINs ----- */
{ id: 24, level: 'Intermediate', category: 'Joins', question: 'Cartesian product is produced by?', options: ['INNER JOIN without ON', 'CROSS JOIN', 'Both', 'Neither'], correctAnswer: 'Both', explanation: 'CROSS JOIN or JOIN without ON gives cartesian.', hint: 'Cartesian' },
{ id: 25, level: 'Intermediate', category: 'Joins', question: 'How many tables can JOIN combine in one query?', options: ['Exactly 2', 'Max 255', 'No limit', 'Limited by DB config'], correctAnswer: 'Limited by DB config', explanation: 'Practical limit set by RDBMS.', hint: 'Config' },
{ id: 26, level: 'Advanced', category: 'Joins', question: 'Semi join returns?', options: ['All rows from left', 'Rows from left that have match in right', 'Rows from both sides', 'Duplicate rows'], correctAnswer: 'Rows from left that have match in right', explanation: 'EXISTS / IN produce semi-join.', hint: 'Semi = half' },

/* ----- Sub-queries ----- */
{ id: 27, level: 'Intermediate', category: 'Subqueries', question: 'Correlated sub-query runs once per?', options: ['Table', 'Column', 'Row', 'Database'], correctAnswer: 'Row', explanation: 'Correlated = per outer row.', hint: 'Per row' },
{ id: 28, level: 'Advanced', category: 'Subqueries', question: 'Which operator checks return of sub-query is empty?', options: ['IS NULL', 'EXISTS', 'NOT IN', '= 0'], correctAnswer: 'EXISTS', explanation: 'EXISTS (sub-query) is boolean.', hint: 'Exists' },

/* ----- Set operations ----- */
{ id: 29, level: 'Intermediate', category: 'Set Operations', question: 'Which operator removes duplicates between two SELECTs?', options: ['UNION ALL', 'UNION', 'INTERSECT', 'MINUS'], correctAnswer: 'UNION', explanation: 'UNION removes duplicates, UNION ALL keeps.', hint: 'Union' },
{ id: 30, level: 'Intermediate', category: 'Set Operations', question: 'What does INTERSECT return?', options: ['Rows in first but not second', 'Rows common to both', 'All rows', 'No rows'], correctAnswer: 'Rows common to both', explanation: 'INTERSECT = common rows.', hint: 'Common' },

/* ----- Data definition ----- */
{ id: 31, level: 'Beginner', category: 'DDL', question: 'Command to create a new table?', options: ['NEW TABLE', 'CREATE TABLE', 'ADD TABLE', 'MAKE TABLE'], correctAnswer: 'CREATE TABLE', explanation: 'CREATE TABLE defines new table.', hint: 'Create' },
{ id: 32, level: 'Beginner', category: 'DDL', question: 'Which constraint ensures unique values?', options: ['CHECK', 'UNIQUE', 'DEFAULT', 'NOT NULL'], correctAnswer: 'UNIQUE', explanation: 'UNIQUE prevents duplicates.', hint: 'Unique' },
{ id: 33, level: 'Intermediate', category: 'DDL', question: 'Auto-increment in MySQL is achieved by?', options: ['IDENTITY', 'AUTO_INCREMENT', 'SERIAL', 'SEQUENCE'], correctAnswer: 'AUTO_INCREMENT', explanation: 'MySQL uses AUTO_INCREMENT.', hint: 'Auto' },
{ id: 34, level: 'Intermediate', category: 'DDL', question: 'Which clause adds check condition during creation?', options: ['CHECK', 'VERIFY', 'ASSERT', 'VALIDATE'], correctAnswer: 'CHECK', explanation: 'CHECK (condition) in CREATE TABLE.', hint: 'Check' },

/* ----- Modifying data ----- */
{ id: 35, level: 'Beginner', category: 'DML', question: 'Statement to add new rows?', options: ['ADD', 'INSERT', 'UPDATE', 'CREATE'], correctAnswer: 'INSERT', explanation: 'INSERT INTO … VALUES …', hint: 'Insert' },
{ id: 36, level: 'Beginner', category: 'DML', question: 'Statement to change existing rows?', options: ['MODIFY', 'CHANGE', 'UPDATE', 'ALTER'], correctAnswer: 'UPDATE', explanation: 'UPDATE … SET … WHERE …', hint: 'Update' },
{ id: 37, level: 'Beginner', category: 'DML', question: 'Statement to remove rows?', options: ['REMOVE', 'DELETE', 'DROP', 'ERASE'], correctAnswer: 'DELETE', explanation: 'DELETE FROM … WHERE …', hint: 'Delete' },
{ id: 38, level: 'Intermediate', category: 'DML', question: 'Truncate vs Delete: which resets identity counter?', options: ['DELETE', 'TRUNCATE', 'Both', 'Neither'], correctAnswer: 'TRUNCATE', explanation: 'TRUNCATE reseeds identity.', hint: 'Truncate' },

/* ----- Control of flow / T-SQL ----- */
{ id: 39, level: 'Advanced', category: 'Control Flow', question: 'T-SQL conditional block starts with?', options: ['IF … THEN', 'IF … BEGIN', 'CASE', 'WHILE'], correctAnswer: 'IF … BEGIN', explanation: 'T-SQL: IF … BEGIN … END.', hint: 'Begin' },
{ id: 40, level: 'Advanced', category: 'Control Flow', question: 'Which looping construct exists in T-SQL?', options: ['FOR', 'WHILE', 'LOOP', 'REPEAT'], correctAnswer: 'WHILE', explanation: 'WHILE … BEGIN … END.', hint: 'While' },

/* ----- Views ----- */
{ id: 41, level: 'Intermediate', category: 'Views', question: 'A view is?', options: ['Physical table', 'Stored query', 'Index', 'Trigger'], correctAnswer: 'Stored query', explanation: 'View = virtual table = stored SELECT.', hint: 'Virtual' },
{ id: 42, level: 'Advanced', category: 'Views', question: 'Which option makes view data updatable?', options: ['WITH CHECK OPTION', 'WITH SCHEMABINDING', 'WITH ENCRYPTION', 'WITH READ ONLY'], correctAnswer: 'WITH CHECK OPTION', explanation: 'WITH CHECK OPTION enforces predicates.', hint: 'Check' },

/* ----- Indexes ----- */
{ id: 43, level: 'Intermediate', category: 'Performance', question: 'Clustered index determines?', options: ['Logical order', 'Physical order', 'Memory cache', 'Network speed'], correctAnswer: 'Physical order', explanation: 'Clustered = physical sort of table.', hint: 'Physical' },
{ id: 44, level: 'Advanced', category: 'Performance', question: 'Most selective columns should be placed?', options: ['Leftmost in composite index', 'Rightmost', 'Doesn’t matter', 'In INCLUDE clause'], correctAnswer: 'Leftmost in composite index', explanation: 'Leftmost = first = most selective.', hint: 'Left' },

/* ----- Stored procedures / functions ----- */
{ id: 45, level: 'Advanced', category: 'Stored Procedures', question: 'Stored procedure can return?', options: ['Only scalar', 'Only result-set', 'Scalar or result-set', 'Nothing'], correctAnswer: 'Scalar or result-set', explanation: 'Procedures flexible output.', hint: 'Flexible' },
{ id: 46, level: 'Advanced', category: 'Functions', question: 'User function vs procedure: which can be used inline in SELECT?', options: ['Procedure', 'Function', 'Both', 'Neither'], correctAnswer: 'Function', explanation: 'Functions inline, procedures cannot.', hint: 'Inline' },

/* ----- Triggers ----- */
{ id: 47, level: 'Advanced', category: 'Triggers', question: 'Trigger fired by DELETE operation is?', options: ['AFTER DELETE', 'BEFORE DELETE', 'INSTEAD OF DELETE', 'All'], correctAnswer: 'All', explanation: 'All timing options possible.', hint: 'All' },

/* ----- Transactions & locking ----- */
{ id: 48, level: 'Advanced', category: 'Transactions', question: 'Default isolation level in SQL Server?', options: ['READ UNCOMMITTED', 'READ COMMITTED', 'REPEATABLE READ', 'SERIALIZABLE'], correctAnswer: 'READ COMMITTED', explanation: 'SQL Server default.', hint: 'Read committed' },
{ id: 49, level: 'Advanced', category: 'Transactions', question: 'Phantom reads prevented by?', options: ['READ COMMITTED', 'REPEATABLE READ', 'SERIALIZABLE', 'SNAPSHOT'], correctAnswer: 'SERIALIZABLE', explanation: 'SERIALIZABLE blocks phantoms.', hint: 'Phantom' },

/* ----- Security / grants ----- */
{ id: 50, level: 'Intermediate', category: 'Security', question: 'Command to give user permission?', options: ['GRANT', 'ALLOW', 'PERMIT', 'GIVE'], correctAnswer: 'GRANT', explanation: 'GRANT SELECT ON … TO …', hint: 'Grant' },

/* ----- JSON / XML (modern) ----- */
{ id: 51, level: 'Advanced', category: 'JSON', question: 'Which function extracts JSON value in MySQL?', options: ['JSON_EXTRACT', 'JSON_VALUE', 'JSON_QUERY', '->>'], correctAnswer: 'JSON_EXTRACT', explanation: 'JSON_EXTRACT(doc, path).', hint: 'Extract' },
{ id: 52, level: 'Advanced', category: 'JSON', question: 'SQL Server function to convert row to JSON?', options: ['FOR JSON AUTO', 'TO_JSON', 'ROW_TO_JSON', 'JSONIFY'], correctAnswer: 'FOR JSON AUTO', explanation: 'FOR JSON AUTO clause.', hint: 'For json' },

/* ----- Pivot / unpivot ----- */
{ id: 53, level: 'Advanced', category: 'Pivoting', question: 'T-SQL PIVOT requires?', options: ['Aggregate function', 'Sub-query', 'CTE', 'Window function'], correctAnswer: 'Aggregate function', explanation: 'PIVOT needs agg func.', hint: 'Aggregate' },

/* ----- Recursion ----- */
{ id: 54, level: 'Advanced', category: 'Recursive CTE', question: 'Anchor member in recursive CTE is?', options: ['First SELECT', 'Second SELECT', 'Any SELECT', 'Last SELECT'], correctAnswer: 'First SELECT', explanation: 'Anchor before UNION ALL.', hint: 'Anchor' },

/* ----- Window functions advanced ----- */
{ id: 55, level: 'Advanced', category: 'Window Functions', question: 'Function to access previous row value?', options: ['LAG()', 'LEAD()', 'FIRST_VALUE()', 'LAST_VALUE()'], correctAnswer: 'LAG()', explanation: 'LAG(col) over (…).', hint: 'Lag behind' },
{ id: 56, level: 'Advanced', category: 'Window Functions', question: 'Frame clause ROWS BETWEEN 1 PRECEDING AND CURRENT ROW means?', options: ['Whole partition', '2 rows window', '1 row window', 'Unbounded'], correctAnswer: '2 rows window', explanation: 'Prev + current = 2 rows.', hint: 'Prev + cur' },

/* ----- Generating data ----- */
{ id: 57, level: 'Intermediate', category: 'Data Generation', question: 'Which object generates sequential numbers?', options: ['IDENTITY', 'SEQUENCE', 'AUTO_INCREMENT', 'All'], correctAnswer: 'All', explanation: 'All can generate sequences.', hint: 'All' },

/* ----- Full-text ----- */
{ id: 58, level: 'Advanced', category: 'Full Text', question: 'MySQL full-text predicate?', options: ['LIKE', 'MATCH … AGAINST', 'CONTAINS', 'FREETEXT'], correctAnswer: 'MATCH … AGAINST', explanation: 'MATCH(col) AGAINST(text).', hint: 'Match' },

/* ----- Approximation ----- */
{ id: 59, level: 'Advanced', category: 'Approximation', question: 'Function to quickly approximate distinct count?', options: ['COUNT(DISTINCT)', 'APPROX_COUNT_DISTINCT', 'HyperLogLog', 'Both B & C'], correctAnswer: 'Both B & C', explanation: 'APPROX_COUNT_DISTINCT / HyperLogLog.', hint: 'Approx' },

/* ----- Graph (SQL Server 2022+) ----- */
{ id: 60, level: 'Advanced', category: 'Graph', question: 'Edge table must contain?', options: ['$from_id & $to_id', 'PRIMARY KEY', 'FOREIGN KEY', 'JSON'], correctAnswer: '$from_id & $to_id', explanation: 'Graph pseudo-columns.', hint: 'From to' },

/* ----- Moremisc ----- */
{ id: 61, level: 'Beginner', category: 'Syntax', question: 'Comment that spans multiple lines?', options: ['--', '/* */', '#', 'REM'], correctAnswer: '/* */', explanation: '/* multi-line */.', hint: 'Slash star' },
{ id: 62, level: 'Intermediate', category: 'Constraints', question: 'Foreign key automatically creates?', options: ['Index', 'Trigger', 'View', 'Sequence'], correctAnswer: 'Index', explanation: 'FK usually backed by index.', hint: 'Index' },
{ id: 63, level: 'Advanced', category: 'Partitioning', question: 'Horizontal partitioning splits?', options: ['Columns', 'Rows', 'Files', 'Indexes'], correctAnswer: 'Rows', explanation: 'Rows split across files.', hint: 'Rows' },
{ id: 64, level: 'Advanced', category: 'Temporal', question: 'System-versioned table stores history in?', options: ['Same table', 'History table', 'Archive file', 'Log file'], correctAnswer: 'History table', explanation: 'Temporal history table.', hint: 'History' },
{ id: 65, level: 'Intermediate', category: 'Collations', question: 'Case-sensitive collation suffix?', options: ['_CI', '_CS', '_AI', '_BIN'], correctAnswer: '_CS', explanation: 'CS = Case Sensitive.', hint: 'CS' },

/* ----- Values, CASE, COALESCE ----- */
{ id: 66, level: 'Beginner', category: 'Expressions', question: 'Function that returns first non-NULL value?', options: ['IFNULL', 'ISNULL', 'COALESCE', 'All'], correctAnswer: 'All', explanation: 'All DBs have variant.', hint: 'Coalesce' },
{ id: 67, level: 'Intermediate', category: 'Expressions', question: 'CASE expression default return if no match?', options: ['NULL', '0', 'Empty string', 'Error'], correctAnswer: 'NULL', explanation: 'No match → NULL.', hint: 'Null' },

/* ----- Sampling ----- */
{ id: 68, level: 'Advanced', category: 'Sampling', question: 'Snowflake sample clause?', options: ['SAMPLE (10 ROWS)', 'TABLESAMPLE (10)', 'LIMIT 10', 'FETCH 10'], correctAnswer: 'SAMPLE (10 ROWS)', explanation: 'Snowflake SAMPLE syntax.', hint: 'Sample' },

/* ----- Hyphenated names ----- */
{ id: 69, level: 'Beginner', category: 'Identifiers', question: 'How to quote column-name with space?', options: ['"col name"', '`col name`', '[col name]', 'All depending on DB'], correctAnswer: 'All depending on DB', explanation: 'ANSI ", MySQL `, SQL Server [].', hint: 'Quote' },

/* ----- Boolean logic ----- */
{ id: 70, level: 'Beginner', category: 'Logic', question: 'Which operator means "not equal"?', options: ['!=', '<>', 'Both', 'Only <>'], correctAnswer: 'Both', explanation: '!= and <> are synonyms.', hint: 'Not equal' },

/* ----- Dates ----- */
{ id: 71, level: 'Beginner', category: 'Dates', question: 'Current date/time function?', options: ['NOW()', 'CURRENT_TIMESTAMP', 'GETDATE()', 'All'], correctAnswer: 'All', explanation: 'DB-specific variants.', hint: 'Now' },
{ id: 72, level: 'Intermediate', category: 'Dates', question: 'Add 3 days to a date in PostgreSQL?', options: ['date + 3', 'date + INTERVAL \'3 days\'', 'DATEADD(day,3,date)', 'Both A & B'], correctAnswer: 'Both A & B', explanation: 'Pg allows + integer or interval.', hint: 'Add' },

/* ----- Intervals ----- */
{ id: 73, level: 'Intermediate', category: 'Intervals', question: 'Interval literal for 2 hours 30 minutes?', options: ['INTERVAL \'2:30\'', 'INTERVAL \'2 hours 30 minutes\'', 'Both', 'Neither'], correctAnswer: 'Both', explanation: 'ANSI supports both.', hint: 'Interval' },

/* ----- Sequences vs identity ----- */
{ id: 74, level: 'Advanced', category: 'Sequences', question: 'Identity column internally uses?', options: ['Sequence', 'Trigger', 'Default', 'Rule'], correctAnswer: 'Sequence', explanation: 'Identity = wrapper over seq.', hint: 'Sequence' },

/* ----- Synonyms ----- */
{ id: 75, level: 'Advanced', category: 'Synonyms', question: 'Synonym provides?', options: ['Performance boost', 'Alternate name', 'Security', 'Compression'], correctAnswer: 'Alternate name', explanation: 'Alias for object.', hint: 'Alias' },

/* ----- Materialized views ----- */
{ id: 76, level: 'Advanced', category: 'Materialized Views', question: 'To refresh data use?', options: ['REFRESH', 'REBUILD', 'RECOMPUTE', 'REFRESH MATERIALIZED VIEW'], correctAnswer: 'REFRESH MATERIALIZED VIEW', explanation: 'Pg / Oracle syntax.', hint: 'Refresh' },

/* ----- Query hints ----- */
{ id: 77, level: 'Advanced', category: 'Hints', question: 'Hint to force index in SQL Server?', options: ['WITH (INDEX=idx)', 'USE INDEX', 'FORCE INDEX', 'INDEX HINT'], correctAnswer: 'WITH (INDEX=idx)', explanation: 'Table hint syntax.', hint: 'With' },

/* ----- XML ----- */
{ id: 78, level: 'Advanced', category: 'XML', question: 'SQL Server FOR XML mode returns?', options: ['Attribute centric', 'Element centric', 'Raw', 'All modes possible'], correctAnswer: 'All modes possible', explanation: 'RAW, AUTO, EXPLICIT, PATH.', hint: 'Modes' },

/* ----- Regex ----- */
{ id: 79, level: 'Advanced', category: 'Regex', question: 'PostgreSQL regex operator?', options: ['~', 'REGEXP', 'RLIKE', 'Both A&B'], correctAnswer: '~', explanation: '~ is POSIX regex.', hint: 'Tilde' },

/* ----- Merge ----- */
{ id: 80, level: 'Advanced', category: 'MERGE', question: 'MERGE statement performs?', options: ['Only INSERT', 'Only UPDATE', 'Only DELETE', 'INSERT+UPDATE+DELETE'], correctAnswer: 'INSERT+UPDATE+DELETE', explanation: 'Upsert & delete in one.', hint: 'Upsert' },

/* ----- Arrays (PostgreSQL) ----- */
{ id: 81, level: 'Advanced', category: 'Arrays', question: 'Access first element of array col?', options: ['col[0]', 'col[1]', 'col(1)', 'FIRST(col)'], correctAnswer: 'col[1]', explanation: 'Pg arrays 1-based.', hint: 'One based' },

/* ----- Range types ----- */
{ id: 82, level: 'Advanced', category: 'Ranges', question: 'Operator tests overlap of two ranges?', options: ['&&', '&>', '&<', '@>'], correctAnswer: '&&', explanation: '&& = overlaps.', hint: 'Amp amp' },

/* ----- Enum ----- */
{ id: 83, level: 'Intermediate', category: 'Types', question: 'Enum values stored as?', options: ['Strings', 'Integers', 'Floats', 'JSON'], correctAnswer: 'Integers', explanation: 'Internally integers.', hint: 'Int' },

/* ----- Geospatial ----- */
{ id: 84, level: 'Advanced', category: 'PostGIS', question: 'Distance between two points function?', options: ['ST_Distance', 'Distance', 'GEO_DISTANCE', 'Length'], correctAnswer: 'ST_Distance', explanation: 'ST_Distance(geom,geom).', hint: 'ST' },

/* ----- Hypothetical & inverse distribution ----- */
{ id: 85, level: 'Advanced', category: 'Statistics', question: 'Function returns hypothetical rank?', options: ['RANK', 'CUME_DIST', 'PERCENT_RANK', 'All'], correctAnswer: 'All', explanation: 'Within-group fns.', hint: 'Within' },

/* ----- More window ----- */
{ id: 86, level: 'Advanced', category: 'Window Functions', question: 'Frame clause ROWS UNBOUNDED PRECEDING means?', options: ['Current row only', 'From partition start to current', 'Whole partition', 'Next row'], correctAnswer: 'From partition start to current', explanation: 'Start → current row.', hint: 'Unbounded prev' },
{ id: 87, level: 'Advanced', category: 'Window Functions', question: 'Function to divide partition into equal buckets?', options: ['NTILE', 'WIDTH_BUCKET', 'BUCKET', 'GROUPING'], correctAnswer: 'NTILE', explanation: 'NTILE(n) creates n buckets.', hint: 'N tile' },

/* ----- More JSON ----- */
{ id: 88, level: 'Advanced', category: 'JSON', question: 'PostgreSQL operator extracts text from JSON?', options: ['->>', '#>>', 'Both', 'Neither'], correctAnswer: 'Both', explanation: '->> key, #>> path.', hint: 'Arrow' },

/* ----- More control flow ----- */
{ id: 89, level: 'Advanced', category: 'Control Flow', question: 'T-SQL TRY…CATCH blocks handle?', options: ['Syntax errors', 'Compile errors', 'Runtime errors', 'All'], correctAnswer: 'Runtime errors', explanation: 'Catch runtime exceptions.', hint: 'Runtime' },

/* ----- More performance ----- */
{ id: 90, level: 'Advanced', category: 'Performance', question: 'Covering index means?', options: ['Includes all columns', 'Covers query completely', 'Clustered only', 'Encrypted'], correctAnswer: 'Covers query completely', explanation: 'All columns needed by query.', hint: 'Cover' },

/* ----- More isolation ----- */
{ id: 91, level: 'Advanced', category: 'Transactions', question: 'Serializable isolation uses?', options: ['Shared locks only', 'Range locks', 'Optimistic concurrency', 'No locks'], correctAnswer: 'Range locks', explanation: 'Range locks block phantoms.', hint: 'Range' },

/* ----- More analytic ----- */
{ id: 92, level: 'Advanced', category: 'Window Functions', question: 'Function returns relative rank 0–1?', options: ['RANK', 'DENSE_RANK', 'PERCENT_RANK', 'CUME_DIST'], correctAnswer: 'PERCENT_RANK', explanation: '(rank-1)/(rows-1).', hint: 'Percent' },

/* ----- More regex ----- */
{ id: 93, level: 'Advanced', category: 'Regex', question: 'MySQL regex word boundary?', options: ['\\b', '[[:<:]]', '[[:>:]]', 'Both B&C'], correctAnswer: 'Both B&C', explanation: '[[:<:]] start, [[:>:]] end.', hint: 'Word' },

/* ----- More security ----- */
{ id: 94, level: 'Advanced', category: 'Security', question: 'Row-level security implemented via?', options: ['Policy function', 'Trigger', 'View', 'All'], correctAnswer: 'Policy function', explanation: 'RLS uses policy func.', hint: 'Policy' },

/* ----- More types ----- */
{ id: 95, level: 'Advanced', category: 'Types', question: 'UUID stored as?', options: ['CHAR(36)', 'BINARY(16)', 'Both', 'VARCHAR(36)'], correctAnswer: 'Both', explanation: 'Text or binary possible.', hint: 'Uuid' },

/* ----- More pivot ----- */
{ id: 96, level: 'Advanced', category: 'Pivoting', question: 'Dynamic pivot requires?', options: ['Static columns', 'Dynamic SQL', 'CTE', 'Cursor'], correctAnswer: 'Dynamic SQL', explanation: 'Columns unknown at compile.', hint: 'Dynamic' },

/* ----- More hypothetical ----- */
{ id: 97, level: 'Advanced', category: 'Statistics', question: 'PERCENTILE_CONT is a?', options: ['Aggregate func', 'Window func', 'Both', 'Neither'], correctAnswer: 'Both', explanation: 'Can be used both ways.', hint: 'Both' },

/* ----- More arrays ----- */
{ id: 98, level: 'Advanced', category: 'Arrays', question: 'Operator checks array contains element?', options: ['@>', '<@', '&&', 'IN'], correctAnswer: '@>', explanation: '@> means contains.', hint: 'Contains' },

/* ----- More range ----- */
{ id: 99, level: 'Advanced', category: 'Ranges', question: 'Range type for timestamps?', options: ['tsrange', 'numrange', 'daterange', 'Both A&C'], correctAnswer: 'Both A&C', explanation: 'tsrange + daterange.', hint: 'Time' },

/* ----- Final fun ----- */
{ id: 100, level: 'Advanced', category: 'Trivia', question: 'Which SQL keyword was added latest in ANSI SQL:2011?', options: ['MERGE', 'OFFSET', 'FETCH', 'WINDOW'], correctAnswer: 'WINDOW', explanation: 'WINDOW clause formalised 2011.', hint: 'Window' }
];

/* ----------  PRACTICE EXERCISES (unchanged)  ---------- */
export const practiceExercises = [
  {
    id: 1,
    title: 'Basic SELECT',
    description: 'Practice selecting specific columns',
    schema: `CREATE TABLE employees (
  id INT PRIMARY KEY,
  name VARCHAR(100),
  department VARCHAR(50),
  salary DECIMAL(10,2),
  hire_date DATE
);`,
    tasks: [
      { task: 'Select all columns from the employees table', solution: 'SELECT * FROM employees;', hint: 'Use * to select all columns' },
      { task: 'Select only name and salary columns', solution: 'SELECT name, salary FROM employees;', hint: 'List the column names after SELECT' }
    ]
  },
  {
    id: 2,
    title: 'WHERE Clause',
    description: 'Filter data with conditions',
    schema: `CREATE TABLE products (
  id INT PRIMARY KEY,
  name VARCHAR(100),
  category VARCHAR(50),
  price DECIMAL(10,2),
  stock_quantity INT
);`,
    tasks: [
      { task: 'Find products with price greater than 50', solution: 'SELECT * FROM products WHERE price > 50;', hint: 'Use the greater than operator' },
      { task: 'Find products in the "Electronics" category', solution: "SELECT * FROM products WHERE category = 'Electronics';", hint: 'String values should be in quotes' }
    ]
  },
  {
    id: 3,
    title: 'JOIN Operations',
    description: 'Combine data from multiple tables',
    schema: `CREATE TABLE customers (
  id INT PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100)
);

CREATE TABLE orders (
  id INT PRIMARY KEY,
  customer_id INT,
  order_date DATE,
  total_amount DECIMAL(10,2),
  FOREIGN KEY (customer_id) REFERENCES customers(id)
);`,
    tasks: [
      { task: 'Get customer names with their orders', solution: `SELECT c.name, o.id, o.order_date, o.total_amount
FROM customers c
JOIN orders o ON c.id = o.customer_id;`, hint: 'Use JOIN to combine tables on related columns' },
      { task: 'Find customers who have not placed any orders', solution: `SELECT c.*
FROM customers c
LEFT JOIN orders o ON c.id = o.customer_id
WHERE o.id IS NULL;`, hint: 'Use LEFT JOIN and check for NULL values' }
    ]
  }
];