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

SELECT project_id, project_status FROM PROJECT WHERE project_id = 13;
SELECT proposal_id, proposal_status FROM PROPOSAL WHERE project_id = 13;
INSERT INTO ASSIGNMENT (start_date, agreed_amount, proposal_id) VALUES ('2026-10-25', 60000.00, 28);
SELECT project_id, project_status FROM PROJECT WHERE project_id = 13;
SELECT proposal_id, proposal_status FROM PROPOSAL WHERE project_id = 13;

-- assignment 3 is already fully paid, so this only prints a message
INSERT INTO PAYMENT (amount, payment_method, payment_status, assignment_id) VALUES (20000, 'Card', 'Completed', 3);
SELECT * FROM PAYMENT WHERE assignment_id = 3;

-- paying the last 120,000 on assignment 4 completes it and its project
INSERT INTO PAYMENT (amount, payment_method, payment_status, assignment_id) VALUES (120000, 'Bank Transfer', 'Completed', 4);
SELECT assignment_id, assignment_status, end_date FROM ASSIGNMENT WHERE assignment_id = 4;
SELECT project_id, project_status FROM PROJECT WHERE project_id = 4;

UPDATE DISPUTE SET dispute_status = 'Resolved' WHERE dispute_id = 6;
SELECT dispute_id, dispute_status, resolved_at FROM DISPUTE WHERE dispute_id = 6;
