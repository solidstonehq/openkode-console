// Date and time as typed in the admin forms ("DD/MM/YYYY HH:mm"), converted to and from the stored form ("YYYY-MM-DDTHH:mm").

// Keeps the digits and lays them out as "DD/MM/YYYY HH:mm" while the user types.
export const maskDateTime = (input) => {
    const digits = input.replace(/\D/g, '').substring(0, 12);
    const parts = [digits.substring(0, 2), digits.substring(2, 4), digits.substring(4, 8), digits.substring(8, 10), digits.substring(10, 12)];

    let masked = parts[0];
    if (parts[1]) masked += `/${parts[1]}`;
    if (parts[2]) masked += `/${parts[2]}`;
    if (parts[3]) masked += ` ${parts[3]}`;
    if (parts[4]) masked += `:${parts[4]}`;
    return masked;
};

// "26/12/2026 15:30" -> "2026-12-26T15:30"; null when incomplete or not a real date and time.
export const parseDateTime = (display) => {
    const match = /^(\d{2})\/(\d{2})\/(\d{4}) (\d{2}):(\d{2})$/.exec(display);
    if (!match) return null;

    const [, day, month, year, hour, minute] = match.map(Number);
    const date = new Date(year, month - 1, day, hour, minute);

    const real = date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day
        && date.getHours() === hour && date.getMinutes() === minute;

    return real ? `${match[3]}-${match[2]}-${match[1]}T${match[4]}:${match[5]}` : null;
};

// "2026-12-26T15:30" -> "26/12/2026 15:30"
export const formatDateTime = (stored) => {
    const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(stored || '');
    return match ? `${match[3]}/${match[2]}/${match[1]} ${match[4]}:${match[5]}` : '';
};
