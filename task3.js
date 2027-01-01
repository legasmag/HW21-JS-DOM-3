const dateBoard = document.querySelector("#board");

const dateEvent = new Date(2027, 11, 31, 18, 0, 0);
const date = new Date();

function calculateDateDifference(dateEvent, date) {
    const difference = dateEvent - date;
    const msPerMinute = 60 * 1000;
    const msPerHour = 60 * msPerMinute;
    const msPerDay = 24 * msPerHour;
    
    const days = Math.floor(difference / msPerDay);
    const hours = Math.floor((difference % msPerDay) / msPerHour);
    const minutes = Math.floor((difference % msPerHour) / msPerMinute);
    
    return `Days left: ${days}
    Hours left: ${hours}
    Minutes left: ${minutes}`;
}

const message = document.createElement("p");
message.style.whiteSpace = "pre-line";
message.textContent = dateEvent - date > 0 ? calculateDateDifference(dateEvent, date) : 
    "The event has already passed";
dateBoard.append(message);
