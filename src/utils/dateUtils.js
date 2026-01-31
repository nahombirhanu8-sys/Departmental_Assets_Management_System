/**
 * Formats a date string to DD/MM/YYYY format based on user preference.
 * Use this for all date displays to ensure consistency.
 * 
 * @param {string|Date} dateInput - The date to convert.
 * @returns {string} - Formatted date (e.g., "01/09/2024").
 */
export const formatEthiopianDate = (dateInput) => {
    if (!dateInput) return 'N/A';

    try {
        const date = new Date(dateInput);
        if (isNaN(date.getTime())) return 'Invalid Date';

        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();

        return `${day}/${month}/${year}`;
    } catch (error) {
        console.error("Error formatting date:", error);
        return String(dateInput);
    }
};

/**
 * Formats a Gregorian date to standard Gregorian format (backup).
 * Currently aliased to the main formatter to enforce uniformity.
 */
export const formatGregorianDate = (dateInput) => {
    return formatEthiopianDate(dateInput);
};
