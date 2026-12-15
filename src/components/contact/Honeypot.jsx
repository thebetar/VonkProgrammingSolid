// Hidden from people and screen readers; spam bots fill it in, and a filled-in form is not sent
export default function Honeypot({ value, handleInput }) {
	return (
		<div class="absolute -top-[9999px] -left-[9999px]" aria-hidden="true">
			<label>
				Fax
				<input name="fax" tabIndex="-1" autoComplete="off" value={value()} onInput={handleInput} />
			</label>
		</div>
	);
}
