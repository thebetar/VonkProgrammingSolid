// The extended descriptions are written one sentence per line; on the resume they read as one paragraph
export function entryText(item, isExtended) {
	const text = isExtended ? item.extendedDescription : item.description;
	return text.trim().replace(/\s*\n\s*/g, ' ');
}
