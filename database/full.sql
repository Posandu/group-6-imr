-- PUSL2019 Group 66, AI Projects and Services Freelancing Platform
-- all scripts in one file, in run order (01 to 07)

-- ===== 01_create_tables.sql =====

CREATE TABLE [USER] (
    user_id         INT IDENTITY(1,1) NOT NULL,
    full_name       NVARCHAR(100)     NOT NULL,
    email           NVARCHAR(150)     NOT NULL,
    password_hash   NVARCHAR(255)     NOT NULL,
    phone           VARCHAR(20)       NULL,
    account_status  VARCHAR(20)       NOT NULL CONSTRAINT DF_USER_status  DEFAULT 'Active',
    created_at      DATETIME2         NOT NULL CONSTRAINT DF_USER_created DEFAULT SYSDATETIME(),
    user_type       VARCHAR(20)       NOT NULL,
    CONSTRAINT PK_USER         PRIMARY KEY (user_id),
    CONSTRAINT UQ_USER_email   UNIQUE (email),
    CONSTRAINT CK_USER_status  CHECK (account_status IN ('Active', 'Suspended', 'Deactivated')),
    CONSTRAINT CK_USER_type    CHECK (user_type IN ('Freelancer', 'Client', 'Admin'))
);

CREATE TABLE FREELANCER (
    user_id           INT            NOT NULL,
    bio               NVARCHAR(1000) NULL,
    hourly_rate       DECIMAL(10,2)  NULL,
    experience_years  INT            NOT NULL CONSTRAINT DF_FREELANCER_exp DEFAULT 0,
    CONSTRAINT PK_FREELANCER      PRIMARY KEY (user_id),
    CONSTRAINT FK_FREELANCER_USER FOREIGN KEY (user_id) REFERENCES [USER](user_id) ON DELETE CASCADE,
    CONSTRAINT CK_FREELANCER_rate CHECK (hourly_rate >= 0),
    CONSTRAINT CK_FREELANCER_exp  CHECK (experience_years >= 0)
);

CREATE TABLE CLIENT (
    user_id            INT           NOT NULL,
    client_type        VARCHAR(20)   NOT NULL,
    display_name       NVARCHAR(100) NOT NULL,
    organization_name  NVARCHAR(150) NULL,
    industry           NVARCHAR(100) NULL,
    country            NVARCHAR(60)  NOT NULL,
    CONSTRAINT PK_CLIENT      PRIMARY KEY (user_id),
    CONSTRAINT FK_CLIENT_USER FOREIGN KEY (user_id) REFERENCES [USER](user_id) ON DELETE CASCADE,
    CONSTRAINT CK_CLIENT_type CHECK (client_type IN ('Individual', 'Organization'))
);

CREATE TABLE ADMIN_STAFF (
    user_id       INT          NOT NULL,
    department    NVARCHAR(60) NOT NULL,
    access_level  VARCHAR(20)  NOT NULL CONSTRAINT DF_ADMIN_access DEFAULT 'Staff',
    CONSTRAINT PK_ADMIN_STAFF      PRIMARY KEY (user_id),
    CONSTRAINT FK_ADMIN_STAFF_USER FOREIGN KEY (user_id) REFERENCES [USER](user_id) ON DELETE CASCADE,
    CONSTRAINT CK_ADMIN_access     CHECK (access_level IN ('Staff', 'Supervisor', 'Manager'))
);

CREATE TABLE AI_CATEGORY (
    category_id    INT IDENTITY(1,1) NOT NULL,
    category_name  NVARCHAR(60)      NOT NULL,
    description    NVARCHAR(500)     NULL,
    managed_by     INT               NULL,
    CONSTRAINT PK_AI_CATEGORY       PRIMARY KEY (category_id),
    CONSTRAINT UQ_AI_CATEGORY_name  UNIQUE (category_name),
    CONSTRAINT FK_AI_CATEGORY_ADMIN FOREIGN KEY (managed_by) REFERENCES ADMIN_STAFF(user_id)
);

CREATE TABLE AI_SKILL (
    skill_id     INT IDENTITY(1,1) NOT NULL,
    skill_name   NVARCHAR(80)      NOT NULL,
    category_id  INT               NOT NULL,
    CONSTRAINT PK_AI_SKILL          PRIMARY KEY (skill_id),
    CONSTRAINT UQ_AI_SKILL_name     UNIQUE (skill_name),
    CONSTRAINT FK_AI_SKILL_CATEGORY FOREIGN KEY (category_id) REFERENCES AI_CATEGORY(category_id)
);

CREATE TABLE FREELANCER_SKILL (
    freelancer_id      INT         NOT NULL,
    skill_id           INT         NOT NULL,
    proficiency_level  VARCHAR(20) NOT NULL,
    CONSTRAINT PK_FREELANCER_SKILL            PRIMARY KEY (freelancer_id, skill_id),
    CONSTRAINT FK_FREELANCER_SKILL_FREELANCER FOREIGN KEY (freelancer_id) REFERENCES FREELANCER(user_id) ON DELETE CASCADE,
    CONSTRAINT FK_FREELANCER_SKILL_SKILL      FOREIGN KEY (skill_id) REFERENCES AI_SKILL(skill_id),
    CONSTRAINT CK_FREELANCER_SKILL_level      CHECK (proficiency_level IN ('Beginner', 'Intermediate', 'Advanced', 'Expert'))
);

CREATE TABLE AI_SERVICE (
    service_id     INT IDENTITY(1,1) NOT NULL,
    service_title  NVARCHAR(150)     NOT NULL,
    description    NVARCHAR(1000)    NULL,
    base_price     DECIMAL(10,2)     NOT NULL,
    delivery_days  INT               NOT NULL,
    is_active      BIT               NOT NULL CONSTRAINT DF_AI_SERVICE_active DEFAULT 1,
    freelancer_id  INT               NOT NULL,
    category_id    INT               NOT NULL,
    CONSTRAINT PK_AI_SERVICE            PRIMARY KEY (service_id),
    CONSTRAINT FK_AI_SERVICE_FREELANCER FOREIGN KEY (freelancer_id) REFERENCES FREELANCER(user_id),
    CONSTRAINT FK_AI_SERVICE_CATEGORY   FOREIGN KEY (category_id) REFERENCES AI_CATEGORY(category_id),
    CONSTRAINT CK_AI_SERVICE_price      CHECK (base_price > 0),
    CONSTRAINT CK_AI_SERVICE_days       CHECK (delivery_days > 0)
);

CREATE TABLE PROJECT (
    project_id      INT IDENTITY(1,1) NOT NULL,
    title           NVARCHAR(150)     NOT NULL,
    description     NVARCHAR(2000)    NOT NULL,
    budget_min      DECIMAL(10,2)     NOT NULL,
    budget_max      DECIMAL(10,2)     NOT NULL,
    deadline        DATE              NULL,
    project_status  VARCHAR(20)       NOT NULL CONSTRAINT DF_PROJECT_status DEFAULT 'Open',
    posted_at       DATETIME2         NOT NULL CONSTRAINT DF_PROJECT_posted DEFAULT SYSDATETIME(),
    client_id       INT               NOT NULL,
    category_id     INT               NOT NULL,
    service_id      INT               NULL,
    CONSTRAINT PK_PROJECT          PRIMARY KEY (project_id),
    CONSTRAINT FK_PROJECT_CLIENT   FOREIGN KEY (client_id) REFERENCES CLIENT(user_id),
    CONSTRAINT FK_PROJECT_CATEGORY FOREIGN KEY (category_id) REFERENCES AI_CATEGORY(category_id),
    CONSTRAINT FK_PROJECT_SERVICE  FOREIGN KEY (service_id) REFERENCES AI_SERVICE(service_id),
    CONSTRAINT CK_PROJECT_budget_min CHECK (budget_min > 0),
    CONSTRAINT CK_PROJECT_budget     CHECK (budget_max >= budget_min),
    CONSTRAINT CK_PROJECT_status     CHECK (project_status IN ('Open', 'In Progress', 'Completed', 'Cancelled'))
);

CREATE TABLE PROJECT_SKILL (
    project_id      INT         NOT NULL,
    skill_id        INT         NOT NULL,
    required_level  VARCHAR(20) NOT NULL,
    is_mandatory    BIT         NOT NULL CONSTRAINT DF_PROJECT_SKILL_mand DEFAULT 1,
    CONSTRAINT PK_PROJECT_SKILL         PRIMARY KEY (project_id, skill_id),
    CONSTRAINT FK_PROJECT_SKILL_PROJECT FOREIGN KEY (project_id) REFERENCES PROJECT(project_id) ON DELETE CASCADE,
    CONSTRAINT FK_PROJECT_SKILL_SKILL   FOREIGN KEY (skill_id) REFERENCES AI_SKILL(skill_id),
    CONSTRAINT CK_PROJECT_SKILL_level   CHECK (required_level IN ('Beginner', 'Intermediate', 'Advanced', 'Expert'))
);

CREATE TABLE PROPOSAL (
    proposal_id      INT IDENTITY(1,1) NOT NULL,
    cover_letter     NVARCHAR(2000)    NOT NULL,
    bid_amount       DECIMAL(10,2)     NOT NULL,
    estimated_days   INT               NOT NULL,
    submitted_at     DATETIME2         NOT NULL CONSTRAINT DF_PROPOSAL_submitted DEFAULT SYSDATETIME(),
    proposal_status  VARCHAR(20)       NOT NULL CONSTRAINT DF_PROPOSAL_status DEFAULT 'Pending',
    project_id       INT               NOT NULL,
    freelancer_id    INT               NOT NULL,
    CONSTRAINT PK_PROPOSAL                    PRIMARY KEY (proposal_id),
    CONSTRAINT FK_PROPOSAL_PROJECT            FOREIGN KEY (project_id) REFERENCES PROJECT(project_id),
    CONSTRAINT FK_PROPOSAL_FREELANCER         FOREIGN KEY (freelancer_id) REFERENCES FREELANCER(user_id),
    CONSTRAINT UQ_PROPOSAL_project_freelancer UNIQUE (project_id, freelancer_id),
    CONSTRAINT CK_PROPOSAL_bid                CHECK (bid_amount > 0),
    CONSTRAINT CK_PROPOSAL_days               CHECK (estimated_days > 0),
    CONSTRAINT CK_PROPOSAL_status             CHECK (proposal_status IN ('Pending', 'Accepted', 'Rejected', 'Withdrawn'))
);

CREATE TABLE ASSIGNMENT (
    assignment_id      INT IDENTITY(1,1) NOT NULL,
    start_date         DATE              NOT NULL CONSTRAINT DF_ASSIGNMENT_start DEFAULT CAST(GETDATE() AS DATE),
    end_date           DATE              NULL,
    agreed_amount      DECIMAL(10,2)     NOT NULL,
    assignment_status  VARCHAR(20)       NOT NULL CONSTRAINT DF_ASSIGNMENT_status DEFAULT 'Active',
    proposal_id        INT               NOT NULL,
    CONSTRAINT PK_ASSIGNMENT          PRIMARY KEY (assignment_id),
    CONSTRAINT UQ_ASSIGNMENT_proposal UNIQUE (proposal_id),
    CONSTRAINT FK_ASSIGNMENT_PROPOSAL FOREIGN KEY (proposal_id) REFERENCES PROPOSAL(proposal_id),
    CONSTRAINT CK_ASSIGNMENT_dates    CHECK (end_date >= start_date),
    CONSTRAINT CK_ASSIGNMENT_amount   CHECK (agreed_amount > 0),
    CONSTRAINT CK_ASSIGNMENT_status   CHECK (assignment_status IN ('Active', 'Completed', 'Cancelled'))
);

CREATE TABLE PAYMENT (
    payment_id        INT IDENTITY(1,1) NOT NULL,
    amount            DECIMAL(10,2)     NOT NULL,
    platform_fee      DECIMAL(10,2)     NOT NULL CONSTRAINT DF_PAYMENT_fee DEFAULT 0,
    payment_method    VARCHAR(20)       NOT NULL,
    payment_status    VARCHAR(20)       NOT NULL CONSTRAINT DF_PAYMENT_status DEFAULT 'Pending',
    transaction_date  DATETIME2         NOT NULL CONSTRAINT DF_PAYMENT_date DEFAULT SYSDATETIME(),
    assignment_id     INT               NOT NULL,
    CONSTRAINT PK_PAYMENT            PRIMARY KEY (payment_id),
    CONSTRAINT FK_PAYMENT_ASSIGNMENT FOREIGN KEY (assignment_id) REFERENCES ASSIGNMENT(assignment_id),
    CONSTRAINT CK_PAYMENT_amount     CHECK (amount > 0),
    CONSTRAINT CK_PAYMENT_fee        CHECK (platform_fee >= 0 AND platform_fee <= amount),
    CONSTRAINT CK_PAYMENT_method     CHECK (payment_method IN ('Card', 'Bank Transfer', 'PayPal', 'Wallet')),
    CONSTRAINT CK_PAYMENT_status     CHECK (payment_status IN ('Pending', 'Completed', 'Failed', 'Refunded'))
);

CREATE TABLE REVIEW (
    review_id      INT IDENTITY(1,1) NOT NULL,
    rating         TINYINT           NOT NULL,
    comment        NVARCHAR(1000)    NULL,
    review_date    DATETIME2         NOT NULL CONSTRAINT DF_REVIEW_date DEFAULT SYSDATETIME(),
    assignment_id  INT               NOT NULL,
    reviewer_id    INT               NOT NULL,
    reviewee_id    INT               NOT NULL,
    CONSTRAINT PK_REVIEW                     PRIMARY KEY (review_id),
    CONSTRAINT FK_REVIEW_ASSIGNMENT          FOREIGN KEY (assignment_id) REFERENCES ASSIGNMENT(assignment_id),
    CONSTRAINT FK_REVIEW_REVIEWER            FOREIGN KEY (reviewer_id) REFERENCES [USER](user_id),
    CONSTRAINT FK_REVIEW_REVIEWEE            FOREIGN KEY (reviewee_id) REFERENCES [USER](user_id),
    CONSTRAINT UQ_REVIEW_assignment_reviewer UNIQUE (assignment_id, reviewer_id),
    CONSTRAINT CK_REVIEW_rating              CHECK (rating BETWEEN 1 AND 5),
    CONSTRAINT CK_REVIEW_not_self            CHECK (reviewee_id <> reviewer_id)
);

CREATE TABLE DISPUTE (
    dispute_id      INT IDENTITY(1,1) NOT NULL,
    reason          NVARCHAR(1000)    NOT NULL,
    dispute_status  VARCHAR(20)       NOT NULL CONSTRAINT DF_DISPUTE_status DEFAULT 'Open',
    created_at      DATETIME2         NOT NULL CONSTRAINT DF_DISPUTE_created DEFAULT SYSDATETIME(),
    resolved_at     DATETIME2         NULL,
    assignment_id   INT               NOT NULL,
    raised_by       INT               NOT NULL,
    handled_by      INT               NULL,
    CONSTRAINT PK_DISPUTE            PRIMARY KEY (dispute_id),
    CONSTRAINT FK_DISPUTE_ASSIGNMENT FOREIGN KEY (assignment_id) REFERENCES ASSIGNMENT(assignment_id),
    CONSTRAINT FK_DISPUTE_RAISED_BY  FOREIGN KEY (raised_by) REFERENCES [USER](user_id),
    CONSTRAINT FK_DISPUTE_HANDLED_BY FOREIGN KEY (handled_by) REFERENCES ADMIN_STAFF(user_id),
    CONSTRAINT CK_DISPUTE_status     CHECK (dispute_status IN ('Open', 'Under Review', 'Resolved', 'Rejected')),
    CONSTRAINT CK_DISPUTE_dates      CHECK (resolved_at >= created_at)
);

CREATE INDEX IX_AI_SERVICE_freelancer ON AI_SERVICE(freelancer_id);
CREATE INDEX IX_PROJECT_client        ON PROJECT(client_id);
CREATE INDEX IX_PROJECT_status        ON PROJECT(project_status);
CREATE INDEX IX_PROPOSAL_freelancer   ON PROPOSAL(freelancer_id);
CREATE INDEX IX_PAYMENT_assignment    ON PAYMENT(assignment_id);
CREATE INDEX IX_REVIEW_reviewee       ON REVIEW(reviewee_id);

GO

-- ===== 02_functions.sql =====

CREATE FUNCTION fn_PlatformFee (@amount DECIMAL(10,2))
RETURNS DECIMAL(10,2)
AS
BEGIN
    RETURN ROUND(@amount * 0.10, 2);
END;
GO

CREATE FUNCTION fn_FreelancerAvgRating (@freelancer_id INT)
RETURNS DECIMAL(3,2)
AS
BEGIN
    DECLARE @avg DECIMAL(3,2);
    SELECT @avg = AVG(CAST(rating AS DECIMAL(3,2)))
    FROM REVIEW
    WHERE reviewee_id = @freelancer_id;
    RETURN @avg;
END;
GO

CREATE FUNCTION fn_OutstandingAmount (@assignment_id INT)
RETURNS DECIMAL(10,2)
AS
BEGIN
    DECLARE @agreed DECIMAL(10,2), @paid DECIMAL(10,2);
    SELECT @agreed = agreed_amount FROM ASSIGNMENT WHERE assignment_id = @assignment_id;
    SELECT @paid = ISNULL(SUM(amount), 0)
    FROM PAYMENT
    WHERE assignment_id = @assignment_id AND payment_status = 'Completed';
    RETURN @agreed - @paid;
END;
GO

GO

-- ===== 03_triggers.sql =====

CREATE TRIGGER trg_Assignment_AfterInsert
ON ASSIGNMENT
AFTER INSERT
AS
BEGIN
    SET NOCOUNT ON;

    UPDATE p SET proposal_status = 'Accepted'
    FROM PROPOSAL p
    JOIN inserted i ON i.proposal_id = p.proposal_id;

    UPDATE p SET proposal_status = 'Rejected'
    FROM PROPOSAL p
    JOIN PROPOSAL won ON won.project_id = p.project_id
    JOIN inserted i   ON i.proposal_id = won.proposal_id
    WHERE p.proposal_status = 'Pending';

    UPDATE pr SET project_status = 'In Progress'
    FROM PROJECT pr
    JOIN PROPOSAL p ON p.project_id = pr.project_id
    JOIN inserted i ON i.proposal_id = p.proposal_id;
END;
GO

CREATE TRIGGER trg_Assignment_AfterUpdate
ON ASSIGNMENT
AFTER UPDATE
AS
BEGIN
    SET NOCOUNT ON;

    UPDATE pr
    SET project_status = CASE i.assignment_status WHEN 'Completed' THEN 'Completed' ELSE 'Open' END
    FROM PROJECT pr
    JOIN PROPOSAL p ON p.project_id = pr.project_id
    JOIN inserted i ON i.proposal_id = p.proposal_id
    WHERE i.assignment_status IN ('Completed', 'Cancelled');
END;
GO

-- skips the payment if it's more than what's owed, otherwise adds the 10% fee
CREATE TRIGGER trg_Payment_InsteadOfInsert
ON PAYMENT
INSTEAD OF INSERT
AS
BEGIN
    SET NOCOUNT ON;

    IF EXISTS (SELECT assignment_id FROM inserted
               GROUP BY assignment_id
               HAVING SUM(amount) > dbo.fn_OutstandingAmount(assignment_id))
    BEGIN
        PRINT 'Payment not saved - its more than the amount still owed.';
        RETURN;
    END;

    INSERT INTO PAYMENT (amount, platform_fee, payment_method, payment_status, transaction_date, assignment_id)
    SELECT amount,
           CASE WHEN ISNULL(platform_fee, 0) = 0 THEN dbo.fn_PlatformFee(amount) ELSE platform_fee END,
           payment_method,
           ISNULL(payment_status, 'Pending'),
           ISNULL(transaction_date, SYSDATETIME()),
           assignment_id
    FROM inserted;
END;
GO

-- once an assignment is fully paid, mark it Completed (the update trigger then completes the project)
CREATE TRIGGER trg_CompleteAssignment
ON PAYMENT
AFTER INSERT
AS
BEGIN
    SET NOCOUNT ON;

    UPDATE ASSIGNMENT
    SET assignment_status = 'Completed',
        end_date = ISNULL(end_date, CAST(GETDATE() AS DATE))
    WHERE assignment_id IN (SELECT assignment_id FROM inserted)
      AND assignment_status = 'Active'
      AND dbo.fn_OutstandingAmount(assignment_id) = 0;
END;
GO

CREATE TRIGGER trg_DisputeResolved
ON DISPUTE
AFTER UPDATE
AS
BEGIN
    SET NOCOUNT ON;

    UPDATE d SET resolved_at = SYSDATETIME()
    FROM DISPUTE d
    JOIN inserted i ON i.dispute_id = d.dispute_id
    WHERE i.dispute_status IN ('Resolved', 'Rejected')
      AND d.resolved_at IS NULL;
END;
GO

GO

-- ===== 04_views.sql =====

CREATE VIEW vw_FreelancerProjectSummary
AS
SELECT
    f.user_id AS freelancer_id,
    u.full_name AS freelancer_name,
    f.hourly_rate,
    (SELECT COUNT(*) FROM PROPOSAL p WHERE p.freelancer_id = f.user_id) AS proposals_submitted,
    (SELECT COUNT(*) FROM PROPOSAL p WHERE p.freelancer_id = f.user_id AND p.proposal_status = 'Accepted') AS proposals_accepted,
    (SELECT COUNT(*) FROM ASSIGNMENT a JOIN PROPOSAL p ON p.proposal_id = a.proposal_id
      WHERE p.freelancer_id = f.user_id AND a.assignment_status = 'Active') AS active_projects,
    (SELECT COUNT(*) FROM ASSIGNMENT a JOIN PROPOSAL p ON p.proposal_id = a.proposal_id
      WHERE p.freelancer_id = f.user_id AND a.assignment_status = 'Completed') AS completed_projects,
    (SELECT ISNULL(SUM(pay.amount - pay.platform_fee), 0)
       FROM PAYMENT pay
       JOIN ASSIGNMENT a ON a.assignment_id = pay.assignment_id
       JOIN PROPOSAL p   ON p.proposal_id = a.proposal_id
      WHERE p.freelancer_id = f.user_id AND pay.payment_status = 'Completed') AS total_earned,
    dbo.fn_FreelancerAvgRating(f.user_id) AS avg_rating
FROM FREELANCER f
JOIN [USER] u ON u.user_id = f.user_id;
GO

CREATE VIEW vw_ClientProjectSummary
AS
SELECT
    c.user_id AS client_id,
    c.display_name,
    c.organization_name,
    c.country,
    COUNT(pr.project_id) AS projects_posted,
    SUM(CASE WHEN pr.project_status = 'Open'        THEN 1 ELSE 0 END) AS open_projects,
    SUM(CASE WHEN pr.project_status = 'In Progress' THEN 1 ELSE 0 END) AS in_progress_projects,
    SUM(CASE WHEN pr.project_status = 'Completed'   THEN 1 ELSE 0 END) AS completed_projects,
    (SELECT ISNULL(SUM(pay.amount), 0)
       FROM PAYMENT pay
       JOIN ASSIGNMENT a ON a.assignment_id = pay.assignment_id
       JOIN PROPOSAL p   ON p.proposal_id = a.proposal_id
       JOIN PROJECT p2   ON p2.project_id = p.project_id
      WHERE p2.client_id = c.user_id AND pay.payment_status = 'Completed') AS total_spent
FROM CLIENT c
LEFT JOIN PROJECT pr ON pr.client_id = c.user_id
GROUP BY c.user_id, c.display_name, c.organization_name, c.country;
GO

CREATE VIEW vw_ProjectPaymentSummary
AS
SELECT
    a.assignment_id,
    pr.project_id,
    pr.title AS project_title,
    c.display_name AS client_name,
    u.full_name AS freelancer_name,
    a.assignment_status,
    a.agreed_amount,
    ISNULL(SUM(CASE WHEN pay.payment_status = 'Completed' THEN pay.amount END), 0)       AS total_paid,
    ISNULL(SUM(CASE WHEN pay.payment_status = 'Completed' THEN pay.platform_fee END), 0) AS platform_revenue,
    dbo.fn_OutstandingAmount(a.assignment_id) AS outstanding_amount
FROM ASSIGNMENT a
JOIN PROPOSAL p ON p.proposal_id = a.proposal_id
JOIN PROJECT pr ON pr.project_id = p.project_id
JOIN CLIENT c   ON c.user_id = pr.client_id
JOIN [USER] u   ON u.user_id = p.freelancer_id
LEFT JOIN PAYMENT pay ON pay.assignment_id = a.assignment_id
GROUP BY a.assignment_id, pr.project_id, pr.title, c.display_name, u.full_name,
         a.assignment_status, a.agreed_amount;
GO

CREATE VIEW vw_AIServiceReport
AS
SELECT
    s.service_id,
    s.service_title,
    cat.category_name,
    u.full_name AS freelancer_name,
    s.base_price,
    s.delivery_days,
    s.is_active,
    COUNT(DISTINCT pr.project_id) AS projects_ordered,
    COUNT(DISTINCT CASE WHEN pr.project_status = 'Completed' THEN pr.project_id END) AS projects_completed,
    ISNULL(SUM(CASE WHEN pay.payment_status = 'Completed' THEN pay.amount END), 0)       AS total_revenue,
    ISNULL(SUM(CASE WHEN pay.payment_status = 'Completed' THEN pay.platform_fee END), 0) AS platform_revenue
FROM AI_SERVICE s
JOIN AI_CATEGORY cat   ON cat.category_id = s.category_id
JOIN [USER] u          ON u.user_id = s.freelancer_id
LEFT JOIN PROJECT pr   ON pr.service_id = s.service_id
LEFT JOIN PROPOSAL p   ON p.project_id = pr.project_id AND p.proposal_status = 'Accepted'
LEFT JOIN ASSIGNMENT a ON a.proposal_id = p.proposal_id
LEFT JOIN PAYMENT pay  ON pay.assignment_id = a.assignment_id
GROUP BY s.service_id, s.service_title, cat.category_name, u.full_name,
         s.base_price, s.delivery_days, s.is_active;
GO

GO

-- ===== 05_stored_procedures.sql =====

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

GO

-- ===== 06_sample_data.sql =====

INSERT INTO [USER] (full_name, email, password_hash, phone, account_status, created_at, user_type) VALUES
    (N'Nimal Perera', N'nimal.perera@example.com', N'5270f717abea88ecec5e63524b37b944:57251f676b80088cffd63d2da7b1f7129fa0b9bcba5e33896adfc1c845c05f24', N'+94 77 123 4501', N'Active', N'2026-03-02 09:15', N'Freelancer'),
    (N'Ayesha Fernando', N'ayesha.fernando@example.com', N'5270f717abea88ecec5e63524b37b944:57251f676b80088cffd63d2da7b1f7129fa0b9bcba5e33896adfc1c845c05f24', N'+94 71 234 5602', N'Active', N'2026-03-05 11:40', N'Freelancer'),
    (N'Kasun Jayasinghe', N'kasun.jayasinghe@example.com', N'5270f717abea88ecec5e63524b37b944:57251f676b80088cffd63d2da7b1f7129fa0b9bcba5e33896adfc1c845c05f24', N'+94 76 345 6703', N'Active', N'2026-03-09 14:05', N'Freelancer'),
    (N'Dilini Wickramasinghe', N'dilini.w@example.com', N'5270f717abea88ecec5e63524b37b944:57251f676b80088cffd63d2da7b1f7129fa0b9bcba5e33896adfc1c845c05f24', N'+94 70 456 7804', N'Active', N'2026-03-12 10:20', N'Freelancer'),
    (N'Ravindu Silva', N'ravindu.silva@example.com', N'5270f717abea88ecec5e63524b37b944:57251f676b80088cffd63d2da7b1f7129fa0b9bcba5e33896adfc1c845c05f24', N'+94 75 567 8905', N'Active', N'2026-03-18 16:45', N'Freelancer'),
    (N'Sarah Mitchell', N'sarah.mitchell@example.com', N'5270f717abea88ecec5e63524b37b944:57251f676b80088cffd63d2da7b1f7129fa0b9bcba5e33896adfc1c845c05f24', N'+44 7700 900101', N'Active', N'2026-03-21 08:30', N'Freelancer'),
    (N'Arjun Mehta', N'arjun.mehta@example.com', N'5270f717abea88ecec5e63524b37b944:57251f676b80088cffd63d2da7b1f7129fa0b9bcba5e33896adfc1c845c05f24', N'+91 98200 11007', N'Active', N'2026-04-01 13:10', N'Freelancer'),
    (N'Chen Wei', N'chen.wei@example.com', N'5270f717abea88ecec5e63524b37b944:57251f676b80088cffd63d2da7b1f7129fa0b9bcba5e33896adfc1c845c05f24', N'+86 138 0013 8008', N'Active', N'2026-04-04 07:55', N'Freelancer'),
    (N'Fatima Rahman', N'fatima.rahman@example.com', N'5270f717abea88ecec5e63524b37b944:57251f676b80088cffd63d2da7b1f7129fa0b9bcba5e33896adfc1c845c05f24', N'+880 1711 000909', N'Active', N'2026-04-10 12:25', N'Freelancer'),
    (N'Lucas Oliveira', N'lucas.oliveira@example.com', N'5270f717abea88ecec5e63524b37b944:57251f676b80088cffd63d2da7b1f7129fa0b9bcba5e33896adfc1c845c05f24', N'+55 11 91234 5010', N'Active', N'2026-04-15 15:00', N'Freelancer'),
    (N'Tharindu Bandara', N'tharindu.bandara@example.com', N'5270f717abea88ecec5e63524b37b944:57251f676b80088cffd63d2da7b1f7129fa0b9bcba5e33896adfc1c845c05f24', N'+94 77 900 1111', N'Active', N'2026-04-20 09:00', N'Client'),
    (N'Priya Nair', N'priya.nair@example.com', N'5270f717abea88ecec5e63524b37b944:57251f676b80088cffd63d2da7b1f7129fa0b9bcba5e33896adfc1c845c05f24', N'+91 98450 22222', N'Active', N'2026-04-22 10:30', N'Client'),
    (N'James Carter', N'james.carter@technova.example.com', N'5270f717abea88ecec5e63524b37b944:57251f676b80088cffd63d2da7b1f7129fa0b9bcba5e33896adfc1c845c05f24', N'+1 415 555 0133', N'Active', N'2026-04-25 18:15', N'Client'),
    (N'Emily Watson', N'emily.watson@mediscan.example.com', N'5270f717abea88ecec5e63524b37b944:57251f676b80088cffd63d2da7b1f7129fa0b9bcba5e33896adfc1c845c05f24', N'+44 20 7946 0144', N'Active', N'2026-05-02 08:45', N'Client'),
    (N'Hiroshi Tanaka', N'hiroshi.tanaka@retailedge.example.com', N'5270f717abea88ecec5e63524b37b944:57251f676b80088cffd63d2da7b1f7129fa0b9bcba5e33896adfc1c845c05f24', N'+81 3 5555 0155', N'Active', N'2026-05-06 06:20', N'Client'),
    (N'Malsha Gunawardena', N'malsha.g@ceylonfinserve.example.com', N'5270f717abea88ecec5e63524b37b944:57251f676b80088cffd63d2da7b1f7129fa0b9bcba5e33896adfc1c845c05f24', N'+94 11 255 0166', N'Active', N'2026-05-10 11:05', N'Client'),
    (N'Omar Haddad', N'omar.haddad@desertlogistics.example.com', N'5270f717abea88ecec5e63524b37b944:57251f676b80088cffd63d2da7b1f7129fa0b9bcba5e33896adfc1c845c05f24', N'+971 4 555 0177', N'Active', N'2026-05-14 13:50', N'Client'),
    (N'Sophie Laurent', N'sophie.laurent@example.com', N'5270f717abea88ecec5e63524b37b944:57251f676b80088cffd63d2da7b1f7129fa0b9bcba5e33896adfc1c845c05f24', N'+33 6 12 34 56 18', N'Active', N'2026-05-19 17:35', N'Client'),
    (N'David Kim', N'david.kim@eduspark.example.com', N'5270f717abea88ecec5e63524b37b944:57251f676b80088cffd63d2da7b1f7129fa0b9bcba5e33896adfc1c845c05f24', N'+82 2 555 0199', N'Active', N'2026-05-23 09:40', N'Client'),
    (N'Nadeesha Herath', N'nadeesha.herath@agrosense.example.com', N'5270f717abea88ecec5e63524b37b944:57251f676b80088cffd63d2da7b1f7129fa0b9bcba5e33896adfc1c845c05f24', N'+94 81 222 0200', N'Active', N'2026-05-28 14:15', N'Client'),
    (N'Kavindi Senanayake', N'kavindi.s@aifreelance.example.com', N'5270f717abea88ecec5e63524b37b944:57251f676b80088cffd63d2da7b1f7129fa0b9bcba5e33896adfc1c845c05f24', N'+94 11 700 0021', N'Active', N'2026-01-05 09:00', N'Admin'),
    (N'Ruwan Dissanayake', N'ruwan.d@aifreelance.example.com', N'5270f717abea88ecec5e63524b37b944:57251f676b80088cffd63d2da7b1f7129fa0b9bcba5e33896adfc1c845c05f24', N'+94 11 700 0022', N'Active', N'2026-01-05 09:10', N'Admin'),
    (N'Ishara Madushani', N'ishara.m@aifreelance.example.com', N'5270f717abea88ecec5e63524b37b944:57251f676b80088cffd63d2da7b1f7129fa0b9bcba5e33896adfc1c845c05f24', N'+94 11 700 0023', N'Active', N'2026-01-06 09:00', N'Admin'),
    (N'Sanjaya Kumara', N'sanjaya.k@aifreelance.example.com', N'5270f717abea88ecec5e63524b37b944:57251f676b80088cffd63d2da7b1f7129fa0b9bcba5e33896adfc1c845c05f24', N'+94 11 700 0024', N'Active', N'2026-01-06 09:20', N'Admin'),
    (N'Hasini Abeysekara', N'hasini.a@aifreelance.example.com', N'5270f717abea88ecec5e63524b37b944:57251f676b80088cffd63d2da7b1f7129fa0b9bcba5e33896adfc1c845c05f24', N'+94 11 700 0025', N'Active', N'2026-01-07 10:00', N'Admin'),
    (N'Chamath Rajapaksha', N'chamath.r@aifreelance.example.com', N'5270f717abea88ecec5e63524b37b944:57251f676b80088cffd63d2da7b1f7129fa0b9bcba5e33896adfc1c845c05f24', N'+94 11 700 0026', N'Active', N'2026-01-08 09:30', N'Admin'),
    (N'Nethmi Liyanage', N'nethmi.l@aifreelance.example.com', N'5270f717abea88ecec5e63524b37b944:57251f676b80088cffd63d2da7b1f7129fa0b9bcba5e33896adfc1c845c05f24', N'+94 11 700 0027', N'Active', N'2026-01-09 11:00', N'Admin'),
    (N'Pasan Weerasinghe', N'pasan.w@aifreelance.example.com', N'5270f717abea88ecec5e63524b37b944:57251f676b80088cffd63d2da7b1f7129fa0b9bcba5e33896adfc1c845c05f24', N'+94 11 700 0028', N'Active', N'2026-01-12 09:00', N'Admin'),
    (N'Tharushi Ekanayake', N'tharushi.e@aifreelance.example.com', N'5270f717abea88ecec5e63524b37b944:57251f676b80088cffd63d2da7b1f7129fa0b9bcba5e33896adfc1c845c05f24', N'+94 11 700 0029', N'Active', N'2026-01-14 09:45', N'Admin'),
    (N'Dinuka Samarasinghe', N'dinuka.s@aifreelance.example.com', N'5270f717abea88ecec5e63524b37b944:57251f676b80088cffd63d2da7b1f7129fa0b9bcba5e33896adfc1c845c05f24', N'+94 11 700 0030', N'Active', N'2026-01-15 10:15', N'Admin');

INSERT INTO FREELANCER (user_id, bio, hourly_rate, experience_years) VALUES
    (1, N'Data scientist focused on forecasting and churn models for retail and telecom.', 5000.00, 6),
    (2, N'NLP engineer building sentiment and text-classification systems.', 6000.00, 5),
    (3, N'Computer vision engineer working on detection for retail and manufacturing.', 5600.00, 4),
    (4, N'BI and analytics consultant: dashboards, KPIs and SQL reporting.', 4000.00, 7),
    (5, N'Generative AI developer building RAG chatbots with LangChain.', 7000.00, 3),
    (6, N'Deep learning researcher specialising in medical imaging.', 11000.00, 9),
    (7, N'MLOps engineer: Docker, Kubernetes and CI/CD for ML models.', 8000.00, 6),
    (8, N'Vision engineer experienced with YOLO and edge deployment.', 7600.00, 5),
    (9, N'Speech AI developer working with Whisper and audio analytics.', 6400.00, 4),
    (10, N'Recommender systems and reinforcement learning specialist.', 9000.00, 8);

INSERT INTO CLIENT (user_id, client_type, display_name, organization_name, industry, country) VALUES
    (11, N'Individual', N'Tharindu Bandara', NULL, N'Recruitment', N'Sri Lanka'),
    (12, N'Individual', N'Priya Nair', NULL, N'E-commerce', N'India'),
    (13, N'Organization', N'TechNova', N'TechNova Solutions Inc.', N'Telecommunications', N'United States'),
    (14, N'Organization', N'MediScan Health', N'MediScan Health Ltd', N'Healthcare', N'United Kingdom'),
    (15, N'Organization', N'RetailEdge', N'RetailEdge Japan K.K.', N'Retail', N'Japan'),
    (16, N'Organization', N'Ceylon FinServe', N'Ceylon FinServe PLC', N'Banking', N'Sri Lanka'),
    (17, N'Organization', N'Desert Logistics', N'Desert Logistics LLC', N'Logistics', N'United Arab Emirates'),
    (18, N'Individual', N'Sophie Laurent', NULL, N'Marketing', N'France'),
    (19, N'Organization', N'EduSpark', N'EduSpark Learning Co.', N'Education', N'South Korea'),
    (20, N'Organization', N'AgroSense Lanka', N'AgroSense Lanka (Pvt) Ltd', N'Agriculture', N'Sri Lanka');

INSERT INTO ADMIN_STAFF (user_id, department, access_level) VALUES
    (21, N'Support', N'Manager'),
    (22, N'Finance', N'Supervisor'),
    (23, N'Support', N'Staff'),
    (24, N'Trust and Safety', N'Supervisor'),
    (25, N'Finance', N'Staff'),
    (26, N'Operations', N'Manager'),
    (27, N'Content and Categories', N'Staff'),
    (28, N'Content and Categories', N'Staff'),
    (29, N'Reporting', N'Manager'),
    (30, N'Support', N'Staff');

INSERT INTO AI_CATEGORY (category_name, description, managed_by) VALUES
    (N'Machine Learning', N'Classical ML: regression, classification, forecasting.', 27),
    (N'Deep Learning', N'Neural network design, training and tuning.', 27),
    (N'Natural Language Processing', N'Text analytics, sentiment, classification and extraction.', 28),
    (N'Computer Vision', N'Image and video analysis, detection and segmentation.', 28),
    (N'Generative AI', N'LLM apps, chatbots, RAG and content generation.', 27),
    (N'Data Analytics', N'Dashboards, KPIs and business intelligence.', 28),
    (N'MLOps', N'Deployment, monitoring and pipelines for ML models.', 26),
    (N'Speech and Audio AI', N'Speech recognition, transcription and audio analysis.', 28),
    (N'Recommender Systems', N'Personalised recommendations and ranking.', 27),
    (N'Reinforcement Learning', N'Agents that learn from rewards, e.g. routing and scheduling.', NULL);

INSERT INTO AI_SKILL (skill_name, category_id) VALUES
    (N'Scikit-learn', 1),
    (N'XGBoost', 1),
    (N'PyTorch', 2),
    (N'TensorFlow', 2),
    (N'Hugging Face Transformers', 3),
    (N'spaCy', 3),
    (N'OpenCV', 4),
    (N'YOLO Object Detection', 4),
    (N'Prompt Engineering', 5),
    (N'LangChain and RAG', 5),
    (N'Power BI', 6),
    (N'Pandas and SQL Analytics', 6),
    (N'Docker and Kubernetes for ML', 7),
    (N'Whisper Speech Recognition', 8),
    (N'Collaborative Filtering', 9),
    (N'Stable-Baselines3', 10);

INSERT INTO FREELANCER_SKILL (freelancer_id, skill_id, proficiency_level) VALUES
    (1, 1, N'Expert'),
    (1, 2, N'Advanced'),
    (1, 12, N'Advanced'),
    (2, 5, N'Expert'),
    (2, 6, N'Advanced'),
    (2, 9, N'Advanced'),
    (3, 7, N'Expert'),
    (3, 8, N'Advanced'),
    (3, 3, N'Advanced'),
    (4, 11, N'Expert'),
    (4, 12, N'Expert'),
    (4, 1, N'Intermediate'),
    (5, 9, N'Expert'),
    (5, 10, N'Expert'),
    (5, 5, N'Advanced'),
    (6, 3, N'Expert'),
    (6, 4, N'Advanced'),
    (6, 13, N'Intermediate'),
    (7, 13, N'Expert'),
    (7, 4, N'Advanced'),
    (7, 1, N'Advanced'),
    (8, 8, N'Expert'),
    (8, 7, N'Advanced'),
    (8, 3, N'Expert'),
    (9, 14, N'Expert'),
    (9, 5, N'Intermediate'),
    (9, 3, N'Advanced'),
    (10, 15, N'Expert'),
    (10, 16, N'Advanced'),
    (10, 1, N'Advanced');

INSERT INTO AI_SERVICE (service_title, description, base_price, delivery_days, is_active, freelancer_id, category_id) VALUES
    (N'Predictive Sales Forecasting Model', N'Time-series forecasting of sales with XGBoost and a short accuracy report.', 90000.00, 14, 1, 1, 1),
    (N'Custom Chatbot with RAG', N'LLM chatbot that answers from your documents, with a web widget.', 160000.00, 21, 1, 5, 5),
    (N'Sentiment Analysis Pipeline', N'Classifies reviews or tweets as positive, neutral or negative.', 70000.00, 10, 1, 2, 3),
    (N'Object Detection for Retail Shelves', N'Detects out-of-stock and misplaced products from shelf photos.', 180000.00, 25, 1, 3, 4),
    (N'Power BI Executive Dashboard', N'Interactive KPI dashboard connected to your database.', 60000.00, 7, 1, 4, 6),
    (N'Deep Learning Model Training and Tuning', N'Training and hyperparameter tuning of CNN or transformer models.', 140000.00, 20, 1, 6, 2),
    (N'ML Model Deployment with Docker', N'Packages a model as an API in Docker with CI/CD.', 100000.00, 10, 1, 7, 7),
    (N'Face and Defect Detection System', N'Real-time detection on camera feeds using YOLO.', 190000.00, 30, 1, 8, 4),
    (N'Call Transcription and Analysis', N'Transcribes calls or lectures with Whisper and extracts key points.', 80000.00, 12, 1, 9, 8),
    (N'Product Recommendation Engine', N'Collaborative-filtering recommendations for e-commerce or e-learning.', 130000.00, 18, 1, 10, 9),
    (N'Prompt Engineering Consultation', N'One-hour session to design and test prompts for your use case.', 30000.00, 3, 1, 5, 5),
    (N'Document Classification with Transformers', N'Fine-tuned BERT model that sorts documents into categories.', 110000.00, 14, 0, 2, 3);

INSERT INTO PROJECT (title, description, budget_min, budget_max, deadline, posted_at, client_id, category_id, service_id) VALUES
    (N'Customer Churn Prediction', N'Predict which telecom customers are likely to cancel in the next 3 months.', 80000.00, 140000.00, N'2026-08-30', N'2026-07-05 10:00', 13, 1, NULL),
    (N'Support Chatbot for Banking App', N'RAG chatbot answering customer questions from our product FAQs.', 140000.00, 240000.00, N'2026-09-10', N'2026-07-10 09:30', 16, 5, 2),
    (N'Product Review Sentiment Dashboard', N'Classify Japanese and English product reviews and show trends.', 60000.00, 100000.00, N'2026-08-20', N'2026-07-18 08:15', 15, 3, NULL),
    (N'Shelf Stock Detection', N'Detect empty shelf spaces from store camera images.', 160000.00, 260000.00, N'2026-10-15', N'2026-07-22 07:45', 15, 4, 4),
    (N'Sales KPI Dashboard', N'Power BI dashboard for monthly online store sales.', 50000.00, 80000.00, N'2026-08-25', N'2026-08-01 12:00', 12, 6, 5),
    (N'Medical Image Classification', N'Classify chest X-rays into normal and pneumonia.', 200000.00, 360000.00, N'2026-11-30', N'2026-08-05 09:00', 14, 2, NULL),
    (N'Model Deployment Pipeline', N'Deploy our churn model as a REST API with monitoring.', 80000.00, 140000.00, N'2026-09-15', N'2026-08-12 15:20', 13, 7, 7),
    (N'Crop Disease Detection from Leaf Images', N'Detect common paddy and tea leaf diseases from phone photos.', 120000.00, 200000.00, N'2026-11-15', N'2026-08-20 11:10', 20, 4, NULL),
    (N'Lecture Transcription System', N'Transcribe recorded lectures in English and Sinhala.', 70000.00, 120000.00, N'2026-10-05', N'2026-09-02 10:40', 19, 8, 9),
    (N'Course Recommendation Engine', N'Recommend courses to students from their enrolment history.', 120000.00, 180000.00, N'2026-12-15', N'2026-09-10 13:00', 19, 9, NULL),
    (N'Delivery Route Optimisation with RL', N'Train an RL agent to plan daily delivery routes.', 180000.00, 300000.00, N'2027-01-31', N'2026-09-18 08:00', 17, 10, NULL),
    (N'Resume Screening with NLP', N'Rank CVs against job descriptions.', 60000.00, 110000.00, N'2026-12-01', N'2026-10-03 16:30', 11, 3, NULL),
    (N'AI Marketing Copy Generator', N'Generate social media captions in my brand voice.', 40000.00, 80000.00, N'2026-12-20', N'2026-10-20 19:05', 18, 5, NULL),
    (N'Fraud Detection Model', N'Flag suspicious card transactions in near real time.', 160000.00, 280000.00, N'2027-02-28', N'2026-11-05 09:25', 16, 1, NULL);

INSERT INTO PROJECT_SKILL (project_id, skill_id, required_level, is_mandatory) VALUES
    (1, 1, N'Advanced', 1),
    (1, 2, N'Intermediate', 0),
    (2, 10, N'Advanced', 1),
    (2, 9, N'Intermediate', 1),
    (3, 5, N'Intermediate', 1),
    (3, 11, N'Beginner', 0),
    (4, 8, N'Advanced', 1),
    (4, 7, N'Intermediate', 1),
    (5, 11, N'Advanced', 1),
    (6, 3, N'Advanced', 1),
    (6, 4, N'Intermediate', 0),
    (7, 13, N'Advanced', 1),
    (8, 8, N'Intermediate', 1),
    (8, 3, N'Intermediate', 1),
    (9, 14, N'Advanced', 1),
    (10, 15, N'Advanced', 1),
    (10, 1, N'Intermediate', 0),
    (11, 16, N'Intermediate', 1),
    (12, 5, N'Advanced', 1),
    (12, 6, N'Intermediate', 1),
    (13, 9, N'Intermediate', 1),
    (14, 1, N'Advanced', 1),
    (14, 2, N'Advanced', 1);

INSERT INTO PROPOSAL (cover_letter, bid_amount, estimated_days, submitted_at, proposal_status, project_id, freelancer_id) VALUES
    (N'I have built churn models for two telecoms and can deliver with SHAP explanations.', 130000.00, 20, N'2026-07-06 09:00', N'Pending', 1, 1),
    (N'I can build the model and a dashboard of at-risk customers.', 120000.00, 25, N'2026-07-06 14:30', N'Pending', 1, 4),
    (N'I will build and deploy the model as an API.', 140000.00, 18, N'2026-07-07 10:15', N'Pending', 1, 7),
    (N'I build RAG chatbots with LangChain; demo available.', 220000.00, 21, N'2026-07-11 08:20', N'Pending', 2, 5),
    (N'NLP background, can build the chatbot with Hugging Face models.', 200000.00, 28, N'2026-07-12 11:00', N'Pending', 2, 2),
    (N'Multilingual sentiment model plus a Power BI view of trends.', 90000.00, 12, N'2026-07-19 09:45', N'Pending', 3, 2),
    (N'Strong in dashboards; will use a pre-trained sentiment model.', 84000.00, 15, N'2026-07-19 16:10', N'Pending', 3, 4),
    (N'Can handle Japanese text with transformer models.', 96000.00, 14, N'2026-07-20 10:30', N'Pending', 3, 9),
    (N'I delivered shelf detection for a supermarket chain last year.', 240000.00, 25, N'2026-07-23 08:00', N'Pending', 4, 3),
    (N'YOLO expert, can run detection on edge devices in store.', 250000.00, 28, N'2026-07-24 12:45', N'Pending', 4, 8),
    (N'I can deliver the dashboard within a week.', 76000.00, 7, N'2026-08-02 10:00', N'Pending', 5, 4),
    (N'Will add a simple sales forecast to the dashboard.', 70000.00, 10, N'2026-08-02 15:30', N'Pending', 5, 1),
    (N'PhD work on chest X-ray classification; target AUC above 190.00.', 320000.00, 45, N'2026-08-06 09:20', N'Pending', 6, 6),
    (N'Experienced with CNNs for image classification.', 300000.00, 40, N'2026-08-07 11:40', N'Pending', 6, 8),
    (N'Can build the model in PyTorch with Grad-CAM explanations.', 340000.00, 50, N'2026-08-07 18:05', N'Withdrawn', 6, 9),
    (N'Docker + FastAPI + Prometheus monitoring, ready in 2 weeks.', 130000.00, 12, N'2026-08-13 09:00', N'Pending', 7, 7),
    (N'Can deploy on Kubernetes with autoscaling.', 120000.00, 14, N'2026-08-13 17:25', N'Pending', 7, 6),
    (N'Will train YOLO on your field photos and ship a mobile model.', 180000.00, 35, N'2026-08-21 10:10', N'Pending', 8, 8),
    (N'OpenCV and PyTorch pipeline for leaf disease detection.', 190000.00, 30, N'2026-08-22 09:35', N'Pending', 8, 3),
    (N'Whisper fine-tuned for Sinhala, with summaries per lecture.', 110000.00, 14, N'2026-09-03 08:50', N'Pending', 9, 9),
    (N'Can transcribe and index lectures for search.', 100000.00, 16, N'2026-09-03 13:15', N'Pending', 9, 2),
    (N'Built course recommenders for two e-learning platforms.', 170000.00, 30, N'2026-09-11 09:05', N'Pending', 10, 10),
    (N'Can build a hybrid recommender with Scikit-learn.', 160000.00, 28, N'2026-09-12 10:45', N'Pending', 10, 1),
    (N'RL routing agent with Stable-Baselines3 and a simulator.', 280000.00, 60, N'2026-09-19 08:30', N'Pending', 11, 10),
    (N'Can deploy and monitor the routing model in production.', 260000.00, 55, N'2026-09-20 15:00', N'Pending', 11, 7),
    (N'Transformer-based CV ranking with explanations for each score.', 100000.00, 20, N'2026-10-04 09:10', N'Pending', 12, 2),
    (N'Can use LLM embeddings to match CVs to jobs.', 104000.00, 18, N'2026-10-05 11:20', N'Pending', 12, 5),
    (N'Prompt-engineered caption generator tuned to your brand.', 60000.00, 7, N'2026-10-21 10:00', N'Pending', 13, 5),
    (N'Fine-tuned text generation for your brand voice.', 70000.00, 10, N'2026-10-22 14:40', N'Pending', 13, 2),
    (N'Fraud models with XGBoost and real-time scoring.', 240000.00, 40, N'2026-11-06 09:30', N'Pending', 14, 1),
    (N'Can build the model and a fraud monitoring dashboard.', 220000.00, 45, N'2026-11-06 16:00', N'Pending', 14, 4),
    (N'Anomaly detection plus a rules layer for card fraud.', 260000.00, 35, N'2026-11-07 08:15', N'Pending', 14, 10);

INSERT INTO ASSIGNMENT (start_date, agreed_amount, proposal_id) VALUES
    (N'2026-07-10', 130000.00, 1),
    (N'2026-07-15', 220000.00, 4),
    (N'2026-07-22', 90000.00, 6),
    (N'2026-07-28', 240000.00, 9),
    (N'2026-08-04', 76000.00, 11),
    (N'2026-08-12', 320000.00, 13),
    (N'2026-08-16', 130000.00, 16),
    (N'2026-08-26', 180000.00, 18),
    (N'2026-09-06', 110000.00, 20),
    (N'2026-09-15', 170000.00, 22),
    (N'2026-09-25', 280000.00, 24),
    (N'2026-10-08', 100000.00, 26);

UPDATE ASSIGNMENT SET end_date = '2026-08-15', assignment_status = 'Completed' WHERE assignment_id = 1;

UPDATE ASSIGNMENT SET end_date = '2026-08-25', assignment_status = 'Completed' WHERE assignment_id = 2;

UPDATE ASSIGNMENT SET end_date = '2026-08-08', assignment_status = 'Completed' WHERE assignment_id = 3;

UPDATE ASSIGNMENT SET end_date = '2026-08-12', assignment_status = 'Completed' WHERE assignment_id = 5;

UPDATE ASSIGNMENT SET end_date = '2026-08-28', assignment_status = 'Completed' WHERE assignment_id = 7;

UPDATE ASSIGNMENT SET end_date = '2026-09-24', assignment_status = 'Completed' WHERE assignment_id = 9;

INSERT INTO PAYMENT (amount, payment_method, payment_status, transaction_date, assignment_id) VALUES
    (65000.00, N'Card', N'Completed', N'2026-07-20 10:00', 1),
    (65000.00, N'Card', N'Completed', N'2026-08-16 11:30', 1),
    (110000.00, N'Bank Transfer', N'Completed', N'2026-07-30 09:15', 2),
    (110000.00, N'Bank Transfer', N'Completed', N'2026-09-01 14:00', 2),
    (90000.00, N'PayPal', N'Completed', N'2026-08-09 08:40', 3),
    (120000.00, N'Bank Transfer', N'Completed', N'2026-08-15 10:20', 4),
    (76000.00, N'Card', N'Completed', N'2026-08-13 12:00', 5),
    (160000.00, N'Bank Transfer', N'Completed', N'2026-09-01 09:00', 6),
    (80000.00, N'Bank Transfer', N'Pending', N'2026-10-05 09:00', 6),
    (130000.00, N'Wallet', N'Completed', N'2026-08-29 16:45', 7),
    (90000.00, N'Card', N'Completed', N'2026-09-20 13:10', 8),
    (55000.00, N'PayPal', N'Completed', N'2026-09-12 10:05', 9),
    (55000.00, N'PayPal', N'Completed', N'2026-09-30 10:05', 9),
    (85000.00, N'Card', N'Completed', N'2026-10-01 15:30', 10),
    (140000.00, N'Card', N'Failed', N'2026-10-09 11:00', 11),
    (140000.00, N'Bank Transfer', N'Completed', N'2026-10-12 09:40', 11),
    (50000.00, N'Wallet', N'Pending', N'2026-11-01 17:20', 12);

INSERT INTO REVIEW (rating, comment, review_date, assignment_id, reviewer_id, reviewee_id) VALUES
    (5, N'Accurate churn model and clear explanation of the drivers.', N'2026-08-17 10:00', 1, 13, 1),
    (4, N'Good client, quick feedback, data took a while to arrive.', N'2026-08-17 15:30', 1, 1, 13),
    (4, N'Chatbot works well; a few answers needed tuning.', N'2026-09-03 09:20', 2, 16, 5),
    (3, N'Second payment was late but the issue was resolved.', N'2026-09-03 18:00', 2, 5, 16),
    (5, N'Handled Japanese reviews very well.', N'2026-08-12 08:10', 3, 15, 2),
    (5, N'Clear requirements and fast payment.', N'2026-08-12 12:00', 3, 2, 15),
    (5, N'Dashboard delivered early and looks great.', N'2026-08-14 11:00', 5, 12, 4),
    (5, N'Friendly client with a well-prepared dataset.', N'2026-08-14 13:45', 5, 4, 12),
    (4, N'Solid deployment; monitoring docs could be more detailed.', N'2026-08-30 10:30', 7, 13, 7),
    (5, N'Professional team, smooth handover.', N'2026-08-30 14:00', 7, 7, 13),
    (4, N'Good accuracy on English; Sinhala improved after revisions.', N'2026-10-01 09:00', 9, 19, 9),
    (5, N'Supportive client, provided extra audio for training.', N'2026-10-01 16:20', 9, 9, 19);

INSERT INTO DISPUTE (reason, dispute_status, created_at, resolved_at, assignment_id, raised_by, handled_by) VALUES
    (N'Final model accuracy was lower than the figure in the proposal.', N'Resolved', N'2026-08-20 09:00', N'2026-08-24 15:00', 1, 13, 22),
    (N'Second milestone payment was delayed by the client.', N'Resolved', N'2026-08-30 10:00', N'2026-09-02 12:00', 2, 5, 22),
    (N'Client added new shelf categories outside the original scope.', N'Under Review', N'2026-09-15 11:30', NULL, 4, 3, 21),
    (N'Freelancer missed the agreed milestone for dataset labelling.', N'Under Review', N'2026-10-01 08:45', NULL, 6, 14, 23),
    (N'Client asked for extra language support without extra payment.', N'Rejected', N'2026-08-10 14:20', N'2026-08-13 10:00', 3, 2, 24),
    (N'Model performs poorly on photos taken in the field.', N'Open', N'2026-10-12 16:00', NULL, 8, 20, NULL),
    (N'Client is not responding to the delivery confirmation.', N'Open', N'2026-10-28 09:15', NULL, 10, 10, NULL),
    (N'Card payment failed and the milestone was delayed.', N'Resolved', N'2026-10-10 10:00', N'2026-10-11 17:30', 11, 17, 25),
    (N'Sinhala transcription accuracy was below expectation.', N'Resolved', N'2026-09-25 13:00', N'2026-09-29 09:30', 9, 19, 21),
    (N'Delivery timeline for the ranking model is unclear.', N'Open', N'2026-11-10 12:40', NULL, 12, 11, NULL);

GO

-- ===== 07_sample_queries.sql =====

SELECT 'USER' AS table_name, COUNT(*) AS row_count FROM [USER]
UNION ALL SELECT 'FREELANCER', COUNT(*) FROM FREELANCER
UNION ALL SELECT 'CLIENT', COUNT(*) FROM CLIENT
UNION ALL SELECT 'ADMIN_STAFF', COUNT(*) FROM ADMIN_STAFF
UNION ALL SELECT 'AI_CATEGORY', COUNT(*) FROM AI_CATEGORY
UNION ALL SELECT 'AI_SKILL', COUNT(*) FROM AI_SKILL
UNION ALL SELECT 'FREELANCER_SKILL', COUNT(*) FROM FREELANCER_SKILL
UNION ALL SELECT 'AI_SERVICE', COUNT(*) FROM AI_SERVICE
UNION ALL SELECT 'PROJECT', COUNT(*) FROM PROJECT
UNION ALL SELECT 'PROJECT_SKILL', COUNT(*) FROM PROJECT_SKILL
UNION ALL SELECT 'PROPOSAL', COUNT(*) FROM PROPOSAL
UNION ALL SELECT 'ASSIGNMENT', COUNT(*) FROM ASSIGNMENT
UNION ALL SELECT 'PAYMENT', COUNT(*) FROM PAYMENT
UNION ALL SELECT 'REVIEW', COUNT(*) FROM REVIEW
UNION ALL SELECT 'DISPUTE', COUNT(*) FROM DISPUTE;

SELECT project_id, title, project_status FROM PROJECT ORDER BY project_id;
SELECT proposal_id, project_id, freelancer_id, proposal_status FROM PROPOSAL ORDER BY project_id, proposal_id;
SELECT payment_id, assignment_id, amount, platform_fee, payment_status FROM PAYMENT ORDER BY payment_id;

SELECT dbo.fn_PlatformFee(250000.00) AS fee_on_250000;
SELECT u.full_name, dbo.fn_FreelancerAvgRating(f.user_id) AS avg_rating
FROM FREELANCER f JOIN [USER] u ON u.user_id = f.user_id;
SELECT assignment_id, agreed_amount, dbo.fn_OutstandingAmount(assignment_id) AS outstanding
FROM ASSIGNMENT;

SELECT * FROM vw_FreelancerProjectSummary ORDER BY total_earned DESC;
SELECT * FROM vw_ClientProjectSummary ORDER BY total_spent DESC;
SELECT * FROM vw_ProjectPaymentSummary ORDER BY assignment_id;
SELECT * FROM vw_AIServiceReport ORDER BY total_revenue DESC;

EXEC sp_FindFreelancersBySkills @project_id = 14;
EXEC sp_RevenueReport @start_date = '2026-07-01', @end_date = '2026-12-31';

EXEC sp_RegisterProject
    @client_id   = 12,
    @category_id = 3,
    @title       = N'Customer Email Classifier',
    @description = N'Sort incoming support emails into billing, delivery and product questions.',
    @budget_min  = 60000,
    @budget_max  = 100000,
    @deadline    = '2027-01-20',
    @skill_ids   = '5,6';
-- the new project's skills were saved in the same transaction
SELECT ps.project_id, s.skill_name, ps.required_level
FROM PROJECT_SKILL ps JOIN AI_SKILL s ON s.skill_id = ps.skill_id
WHERE ps.project_id = (SELECT MAX(project_id) FROM PROJECT);

SELECT project_id, project_status FROM PROJECT WHERE project_id = 13;
SELECT proposal_id, proposal_status FROM PROPOSAL WHERE project_id = 13;
INSERT INTO ASSIGNMENT (start_date, agreed_amount, proposal_id) VALUES ('2026-10-25', 60000.00, 28);
SELECT * FROM ASSIGNMENT WHERE proposal_id = 28;
SELECT project_id, project_status FROM PROJECT WHERE project_id = 13;
SELECT proposal_id, proposal_status FROM PROPOSAL WHERE project_id = 13;

-- assignment 3 is already fully paid, so this only prints a message
SELECT assignment_id, agreed_amount, dbo.fn_OutstandingAmount(3) AS outstanding FROM ASSIGNMENT WHERE assignment_id = 3;
SELECT * FROM PAYMENT WHERE assignment_id = 3;
INSERT INTO PAYMENT (amount, payment_method, payment_status, assignment_id) VALUES (20000, 'Card', 'Completed', 3);
SELECT * FROM PAYMENT WHERE assignment_id = 3;

-- paying the last 120,000 on assignment 4 completes it and its project
SELECT assignment_id, assignment_status, dbo.fn_OutstandingAmount(4) AS outstanding FROM ASSIGNMENT WHERE assignment_id = 4;
SELECT project_id, project_status FROM PROJECT WHERE project_id = 4;
INSERT INTO PAYMENT (amount, payment_method, payment_status, assignment_id) VALUES (120000, 'Bank Transfer', 'Completed', 4);
SELECT assignment_id, assignment_status, end_date, dbo.fn_OutstandingAmount(4) AS outstanding FROM ASSIGNMENT WHERE assignment_id = 4;
SELECT project_id, project_status FROM PROJECT WHERE project_id = 4;
SELECT TOP 1 payment_id, amount, platform_fee FROM PAYMENT WHERE assignment_id = 4 ORDER BY payment_id DESC;

SELECT dispute_id, dispute_status, resolved_at FROM DISPUTE WHERE dispute_id = 6;
UPDATE DISPUTE SET dispute_status = 'Resolved' WHERE dispute_id = 6;
SELECT dispute_id, dispute_status, resolved_at FROM DISPUTE WHERE dispute_id = 6;

GO
