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
