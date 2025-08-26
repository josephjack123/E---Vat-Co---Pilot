export const VAT_RATE = 0.15; // 15%

export function parseAmount(input) {
	if (typeof input === 'number') return isFinite(input) ? input : NaN;
	if (typeof input !== 'string') return NaN;
	const normalized = input.replace(/,/g, '').trim();
	if (normalized.length === 0) return NaN;
	const value = Number(normalized);
	return isFinite(value) ? value : NaN;
}

export function calculateVat(baseAmount) {
	const vat = roundToTwo(baseAmount * VAT_RATE);
	const total = roundToTwo(baseAmount + vat);
	return { vat, total };
}

export function roundToTwo(value) {
	return Math.round((value + Number.EPSILON) * 100) / 100;
}