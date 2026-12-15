// The result of sending the contact form, announced to screen readers when it appears
export default function FormStatus({ status }) {
	return (
		<>
			{status() === 'success' && (
				<p role="status" class="text-sm text-green-700 dark:text-green-400">
					Message sent successfully!
				</p>
			)}
			{status() === 'error' && (
				<p role="alert" class="text-sm text-red-700 dark:text-red-400">
					Something went wrong. Please try again.
				</p>
			)}
		</>
	);
}
