// Experience and education dates read "Sep 2024 – Oct 2026"; a certification has the same start and end
// date, so it shows that one date ("Dec 2026")
export function formatDateRange({ startDate, endDate }) {
	return startDate === endDate ? startDate : `${startDate} – ${endDate}`;
}
