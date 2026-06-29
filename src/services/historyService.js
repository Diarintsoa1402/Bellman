const KEY = "bellman-history";

export function getHistory() {
    return JSON.parse(localStorage.getItem(KEY)) || [];
}

export function saveHistory(item) {
    const history = getHistory();

    history.unshift(item);

    localStorage.setItem(
        KEY,
        JSON.stringify(history)
    );
}

export function clearHistory() {
    localStorage.removeItem(KEY);
}