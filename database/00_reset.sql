-- Wipes every object the other scripts create, so 01-06 can be run again.
-- Use it on Azure SQL, where you can't drop and recreate the database.
-- WARNING: this deletes all data.

-- foreign keys first, so the tables can be dropped in any order
DECLARE @sql NVARCHAR(MAX) = N'';

SELECT @sql += N'ALTER TABLE ' + QUOTENAME(OBJECT_SCHEMA_NAME(parent_object_id)) + N'.'
             + QUOTENAME(OBJECT_NAME(parent_object_id))
             + N' DROP CONSTRAINT ' + QUOTENAME(name) + N';' + CHAR(10)
FROM sys.foreign_keys;
EXEC sp_executesql @sql;

-- then views, procedures, functions and tables (triggers go with their tables)
SET @sql = N'';
SELECT @sql += N'DROP ' + CASE type
                    WHEN 'V'  THEN N'VIEW'
                    WHEN 'P'  THEN N'PROCEDURE'
                    WHEN 'U'  THEN N'TABLE'
                    ELSE N'FUNCTION'
                END
             + N' ' + QUOTENAME(SCHEMA_NAME(schema_id)) + N'.' + QUOTENAME(name) + N';' + CHAR(10)
FROM sys.objects
WHERE is_ms_shipped = 0
  AND type IN ('V', 'P', 'FN', 'IF', 'TF', 'U')
ORDER BY CASE type WHEN 'V' THEN 1 WHEN 'P' THEN 2 WHEN 'U' THEN 4 ELSE 3 END;
EXEC sp_executesql @sql;

SELECT COUNT(*) AS objects_left
FROM sys.objects
WHERE is_ms_shipped = 0 AND type IN ('V', 'P', 'FN', 'IF', 'TF', 'U', 'TR');
