import { useEffect, useRef, useState } from 'react';
import { ActionIcon, TextInput } from '@mantine/core';
import { CalendarEvent } from 'tabler-icons-react';
import { formatDateTime, maskDateTime, parseDateTime } from "../../services/dateTime";

// Date and time typed as DD/MM/YYYY HH:mm (24-hour), or chosen with the calendar button.
// `value` and `onChange` use the stored form, YYYY-MM-DDTHH:mm.
const DateTimeInput = ({ label, value, onChange, onErrorChange }) => {
	const [text, setText] = useState(formatDateTime(value));
	const [error, setError] = useState(false);
	const picker = useRef(null);

	// Follow changes that come from outside, such as the auto-fill button or loading an event.
	useEffect(() => {
		if ((parseDateTime(text) || '') !== (value || '')) {
			setText(formatDateTime(value));
			setError(false);
			onErrorChange && onErrorChange(false);
		}
	}, [value]);

	const update = (input) => {
		const masked = maskDateTime(input);
		const parsed = parseDateTime(masked);
		const invalid = masked !== '' && parsed === null;

		setText(masked);
		setError(invalid);
		onErrorChange && onErrorChange(invalid);
		onChange(parsed || '');
	};

	// The browser's own date and time picker, opened from the calendar button. The text field stays the one that is shown.
	const openPicker = () => {
		const input = picker.current;
		if (!input) return;

		try {
			input.showPicker();
		} catch (e) {
			input.focus();
		}
	};

	return (
		<div style={{ position: 'relative' }}>
			<TextInput
				label={label}
				placeholder="DD/MM/YYYY HH:mm"
				value={text}
				error={error ? 'Use DD/MM/YYYY HH:mm, for example 26/12/2026 15:30' : null}
				onChange={(e) => update(e.currentTarget.value)}
				rightSection={
					<ActionIcon title="Pick date and time" onClick={openPicker}>
						<CalendarEvent size={18} />
					</ActionIcon>
				}
			/>
			<input
				ref={picker}
				type="datetime-local"
				tabIndex={-1}
				aria-hidden="true"
				value={value || ''}
				onChange={(e) => onChange(e.currentTarget.value)}
				style={{ position: 'absolute', left: 0, bottom: 0, width: 1, height: 1, opacity: 0, pointerEvents: 'none' }}
			/>
		</div>
	);
};

export default DateTimeInput;
