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
