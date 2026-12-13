// Blog dates are stored as ISO strings (2026-11-11) and shown as "11 Nov 2026"
export function formatDate(isoDate) {
	const date = new Date(`${isoDate}T12:00:00`);

	if (Number.isNaN(date.getTime())) {
		return isoDate;
	}

	return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}
