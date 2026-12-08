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
