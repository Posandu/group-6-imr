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
