-- @skill_ids like '5,6' or with levels '5:Advanced,6:Expert'
CREATE PROCEDURE sp_RegisterProject
    @client_id       INT,
    @category_id     INT,
    @title           NVARCHAR(150),
    @description     NVARCHAR(2000),
    @budget_min      DECIMAL(10,2),
    @budget_max      DECIMAL(10,2),
    @deadline        DATE,
    @skill_ids       VARCHAR(400),
    @required_level  VARCHAR(20) = 'Intermediate',
    @service_id      INT = NULL
AS
BEGIN
    SET NOCOUNT ON;
    SET XACT_ABORT ON;

    BEGIN TRANSACTION;

    INSERT INTO PROJECT (title, description, budget_min, budget_max, deadline, client_id, category_id, service_id)
    VALUES (@title, @description, @budget_min, @budget_max, @deadline, @client_id, @category_id, @service_id);

    DECLARE @project_id INT = SCOPE_IDENTITY();

    INSERT INTO PROJECT_SKILL (project_id, skill_id, required_level)
    SELECT @project_id,
           CAST(LEFT(value, CHARINDEX(':', value + ':') - 1) AS INT),
           ISNULL(NULLIF(SUBSTRING(value, CHARINDEX(':', value + ':') + 1, 20), ''), @required_level)
    FROM STRING_SPLIT(@skill_ids, ',');

    COMMIT TRANSACTION;

    SELECT * FROM PROJECT WHERE project_id = @project_id;
END;
GO

CREATE PROCEDURE sp_FindFreelancersBySkills
    @project_id INT
AS
BEGIN
    SET NOCOUNT ON;

    SELECT
        f.user_id AS freelancer_id,
        u.full_name,
        f.hourly_rate,
        f.experience_years,
        dbo.fn_FreelancerAvgRating(f.user_id) AS avg_rating,
        COUNT(*) AS skills_matched
    FROM PROJECT_SKILL ps
    JOIN FREELANCER_SKILL fs ON fs.skill_id = ps.skill_id
    JOIN FREELANCER f        ON f.user_id = fs.freelancer_id
    JOIN [USER] u            ON u.user_id = f.user_id
    WHERE ps.project_id = @project_id
    GROUP BY f.user_id, u.full_name, f.hourly_rate, f.experience_years
    ORDER BY skills_matched DESC, avg_rating DESC;
END;
GO

CREATE PROCEDURE sp_RevenueReport
    @start_date DATE,
    @end_date   DATE
AS
BEGIN
    SET NOCOUNT ON;

    SELECT
        YEAR(pay.transaction_date)         AS [year],
        MONTH(pay.transaction_date)        AS [month],
        cat.category_name,
        COUNT(*)                           AS payments,
        SUM(pay.amount)                    AS gross_amount,
        SUM(pay.platform_fee)              AS platform_revenue,
        SUM(pay.amount - pay.platform_fee) AS paid_to_freelancers
    FROM PAYMENT pay
    JOIN ASSIGNMENT a    ON a.assignment_id = pay.assignment_id
    JOIN PROPOSAL p      ON p.proposal_id = a.proposal_id
    JOIN PROJECT pr      ON pr.project_id = p.project_id
    JOIN AI_CATEGORY cat ON cat.category_id = pr.category_id
    WHERE pay.payment_status = 'Completed'
      AND pay.transaction_date >= @start_date
      AND pay.transaction_date <  DATEADD(DAY, 1, @end_date)
    GROUP BY YEAR(pay.transaction_date), MONTH(pay.transaction_date), cat.category_name
    ORDER BY [year], [month], platform_revenue DESC;
END;
GO
