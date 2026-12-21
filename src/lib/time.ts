// Convert an ISO date string to a UTC clock time like "15:28:00".
export function isoToUtcTime(isoString: string): string {
	const date = new Date(isoString);
	return new Intl.DateTimeFormat('en-GB', {
		hour: '2-digit',
		minute: '2-digit',
		second: '2-digit',
		timeZone: 'UTC',
		hour12: false
	}).format(date);
}

//isoToUtcTime('2026-11-22T15:28:00Z'); // "15:28:00"


export interface TimeDifference {
	diffMs: number;
	isFuture: boolean;
	seconds: number;
	minutes: number;
	hours: number;
	days: number;
	formatted: string;
}

// Return the time between now and an ISO date string, split into units.
// Returns null when the input is not a valid date.
export function getTimeDifferenceFromNow(
	isoString: string,
	nowMs: number = Date.now()
): TimeDifference | null {
	const targetMs = Date.parse(isoString);
	if (Number.isNaN(targetMs)) {
		return null;
	}

	const diffMs = targetMs - nowMs;
	const isFuture = diffMs > 0;
	const absSeconds = Math.floor(Math.abs(diffMs) / 1000);
	const seconds = absSeconds % 60;
	const minutes = Math.floor(absSeconds / 60) % 60;
	const hours = Math.floor(absSeconds / 3600) % 24;
	const days = Math.floor(absSeconds / 86400);

	let unitValue: string;
	if (absSeconds < 60) {
		unitValue = `${absSeconds}s`;
	} else if (absSeconds < 3600) {
		unitValue = `${Math.floor(absSeconds / 60)}m`;
	} else if (absSeconds < 86400) {
		unitValue = `${Math.floor(absSeconds / 3600)}h`;
	} else {
		unitValue = `${days}d`;
	}

	const formatted =
		absSeconds < 5
			? 'just now'
			: isFuture
				? `in ${unitValue}`
				: `${unitValue} ago`;

	return {
		diffMs,
		isFuture,
		seconds,
		minutes,
		hours,
		days,
		formatted
	};
}