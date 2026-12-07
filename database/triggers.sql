CREATE TRIGGER trg_CheckRating
ON Review
AFTER INSERT
AS
BEGIN
    IF EXISTS (
        SELECT *
        FROM inserted
        WHERE rating < 1 OR rating > 5
    )
    BEGIN
        RAISERROR('Invalid Rating',16,1)
        ROLLBACK TRANSACTION
    END
END

CREATE TRIGGER trg_AssignProject
ON Assignment
AFTER INSERT
AS
BEGIN
    UPDATE Project
    SET project_status = 'Assigned'
    WHERE project_id IN
    (
        SELECT project_id
        FROM inserted
    )
END



CREATE TRIGGER trg_CompleteAssignment
ON Payment
AFTER INSERT
AS
BEGIN
    UPDATE Assignment
    SET assignment_status = 'Completed'
    WHERE assignment_id IN
    (
        SELECT assignment_id
        FROM inserted
        WHERE payment_status = 'Completed'
    )
END

CREATE TRIGGER trg_ValidateBudget
ON Project
AFTER INSERT, UPDATE
AS
BEGIN
    IF EXISTS (
        SELECT *
        FROM inserted
        WHERE budget_min > budget_max
    )
    BEGIN
        RAISERROR('Minimum budget cannot exceed maximum budget',16,1)
        ROLLBACK TRANSACTION
    END
END

CREATE TRIGGER trg_DisputeResolved
ON Dispute
AFTER UPDATE
AS
BEGIN
    UPDATE Dispute
    SET resolved_at = GETDATE()
    WHERE dispute_id IN
    (
        SELECT dispute_id
        FROM inserted
        WHERE dispute_status = 'Resolved'
    )
END
