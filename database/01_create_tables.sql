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
