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
