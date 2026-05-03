/**
 * Saves the provided data object to sessionStorage under the specified key.
 * @param {string} key - The key under which the data will be stored.
 * @param {Object} data - The data object to save in sessionStorage.
 */
function saveToSession(key, data) {
    try {
        const jsonData = JSON.stringify(data);
        sessionStorage.setItem(key, jsonData);
        console.log(`Data successfully saved to sessionStorage under key: ${key}`);
    } catch (error) {
        console.error('Failed to save data to sessionStorage:', error);
    }
}

/**
 * Loads and parses data from sessionStorage for the specified key.
 * @param {string} key - The key under which the data is stored.
 * @returns {Object|null} - The parsed data object, or null if no data exists.
 */
function loadFromSession(key) {
    try {
        const jsonData = sessionStorage.getItem(key);
        if (jsonData) {
            return JSON.parse(jsonData);
        }
        console.warn(`No data found in sessionStorage for key: ${key}`);
        return null;
    } catch (error) {
        console.error('Failed to load data from sessionStorage:', error);
        return null;
    }
}

/**
 * Clears the data stored in sessionStorage for the specified key.
 * @param {string} key - The key of the data to clear in sessionStorage.
 */
function clearSession(key) {
    try {
        sessionStorage.removeItem(key);
        console.log(`Data cleared from sessionStorage for key: ${key}`);
    } catch (error) {
        console.error('Failed to clear data from sessionStorage:', error);
    }
}

// Export the functions for use in other modules
if (typeof module !== 'undefined' && typeof module.exports !== 'undefined') {
    module.exports = { saveToSession, loadFromSession, clearSession };
}