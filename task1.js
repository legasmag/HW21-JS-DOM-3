const dateBoard = document.querySelector("#board");

const date = new Date();
const year = date.getFullYear();
const month = date.getMonth() + 1;
const dayOfMonth = date.getDate();
const dayOfWeek = date.getDay();
const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function printDate() {
    const dateElement = document.createElement("span");
    dateElement.textContent = "Current Date: ";
    const dateDisplay = document.createTextNode(
        `${dayOfMonth < 10 ? "0" + dayOfMonth : dayOfMonth}.${month < 10 ? "0" + month : month}.${year}`);
    dateBoard.append(dateElement, dateDisplay);
}

function printDayOfWeek() {
    const dayElement = document.createElement("p");
    const dayName = weekdays[dayOfWeek];
    dayElement.textContent = `Today is ${dayName}`;
    dateBoard.append(dayElement);
}

printDate();
printDayOfWeek();

