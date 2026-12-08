import { query } from '../../db.ts';
import { PAGE_SIZE } from '../../paging.ts';

export const listServices = (search: string, state: string, page: number) =>
	query(
		`
		SELECT s.service_id, s.service_title, s.base_price, s.delivery_days, s.is_active,
		       c.category_name, u.full_name AS freelancer_name, s.freelancer_id,
		       (SELECT COUNT(*) FROM PROJECT p WHERE p.service_id = s.service_id) AS orders,
		       COUNT(*) OVER () AS total
		FROM AI_SERVICE s
		JOIN AI_CATEGORY c ON c.category_id = s.category_id
		JOIN [USER] u      ON u.user_id = s.freelancer_id
		WHERE (@search = '' OR s.service_title LIKE '%' + @search + '%'
		       OR u.full_name LIKE '%' + @search + '%')
		  AND (@state = '' OR s.is_active = CASE @state WHEN 'active' THEN 1 ELSE 0 END)
		ORDER BY s.is_active DESC, s.service_title
		OFFSET (@page - 1) * ${PAGE_SIZE} ROWS FETCH NEXT ${PAGE_SIZE} ROWS ONLY`,
		{ search, state, page }
	);

export const setServiceActive = (serviceId: number, active: boolean) =>
	query(`UPDATE AI_SERVICE SET is_active = @active WHERE service_id = @serviceId`, {
		serviceId,
		active
	});
