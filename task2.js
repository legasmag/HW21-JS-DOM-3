const dateBoard = document.querySelector("#board");

const today = new Date();
const newYear = new Date(2026, 11, 31);

function formatDate(date) {
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const dayOfMonth = date.getDate();

    return `${dayOfMonth < 10 ? "0" + dayOfMonth : dayOfMonth}.${month < 10 ? "0" + month : month}.${year}`;
}

function displayDates(date) {
    const yesterday = new Date(date.getTime());
    yesterday.setDate(yesterday.getDate() - 1);
    const tomorrow = new Date(date.getTime());
    tomorrow.setDate(tomorrow.getDate() + 1);

    const yesterdayElement = document.createElement("p");
    yesterdayElement.textContent = `Yesterday: ${formatDate(yesterday)}`;
    dateBoard.append(yesterdayElement);

    const todayElement = document.createElement("p");
    todayElement.textContent = `Today: ${formatDate(date)}`;
    dateBoard.append(todayElement);

    const tomorrowElement = document.createElement("p");
    tomorrowElement.textContent = `Tomorrow: ${formatDate(tomorrow)}`;
    dateBoard.append(tomorrowElement);
}

displayDates(today);
const checkElement = document.createElement("h2");
checkElement.textContent = "Additional check: December, 31st 2026";
dateBoard.append(checkElement);
displayDates(newYear);