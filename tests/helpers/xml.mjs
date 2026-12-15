// A small XML well-formedness check for the generated feed and sitemap, so the tests
// need no XML parser dependency. It checks tag nesting, quoted attributes, a single
// root element and that every & starts a valid entity or character reference.
const NAME = '[A-Za-z_][\\w:.-]*';
const TAG = new RegExp(`<(/?)(${NAME})((?:\\s+${NAME}\\s*=\\s*(?:"[^"<]*"|'[^'<]*'))*)\\s*(/?)>`, 'y');
const ENTITY = /&(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);/y;

function checkAmpersands(text, where) {
	for (let i = text.indexOf('&'); i !== -1; i = text.indexOf('&', i + 1)) {
		ENTITY.lastIndex = i;
		if (!ENTITY.test(text)) {
			throw new Error(`Unescaped & ${where}: ${text.slice(i, i + 30)}`);
		}
	}
}

export function assertWellFormedXml(xml) {
	const body = xml.replace(/^<\?xml\s[^?]*\?>\s*/, '');
	const stack = [];
	let roots = 0;
	let index = 0;

	while (index < body.length) {
		const open = body.indexOf('<', index);
		const text = open === -1 ? body.slice(index) : body.slice(index, open);
		checkAmpersands(text, `in text near offset ${index}`);
		if (stack.length === 0 && text.trim()) throw new Error(`Text outside the root element: ${text.trim().slice(0, 40)}`);
		if (open === -1) break;

		TAG.lastIndex = open;
		const match = TAG.exec(body);
		if (!match) throw new Error(`Malformed tag at offset ${open}: ${body.slice(open, open + 60)}`);

		const [, closing, name, attributes, selfClosing] = match;
		checkAmpersands(attributes, `in the attributes of <${name}>`);

		if (closing) {
			const expected = stack.pop();
			if (expected !== name) throw new Error(`</${name}> closes <${expected}>`);
		} else if (!selfClosing) {
			if (stack.length === 0) roots++;
			stack.push(name);
		} else if (stack.length === 0) {
			roots++;
		}
		index = TAG.lastIndex;
	}

	if (stack.length) throw new Error(`Unclosed elements: ${stack.join(' > ')}`);
	if (roots !== 1) throw new Error(`Expected one root element, found ${roots}`);
}
