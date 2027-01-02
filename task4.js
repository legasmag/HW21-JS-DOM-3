const dateBoard = document.querySelector("#board");
const birthDateStr = "2000-01-29";

function isValidDateFormat(str) {
    const validStr = typeof str === "string" && str.trim().length === 10 && (str[4] === "-" && str[7] === "-");
    if (!validStr) {
        return false;
    }
    const [year, month, day] = str.split("-").map(Number);
    if (!([year, month, day].every(Number.isInteger))) {
        return false;
    }
    return true;
}

function isValidBirthDate(year, month, day) {
    const birthDate = new Date(year, month - 1, day);
    const today = new Date();
    return birthDate.getFullYear() === year &&
        birthDate.getMonth() === month - 1 &&
        birthDate.getDate() === day &&
        birthDate <= today;
}

function calculateAge(year, month, day, today) {
    let age = today.getFullYear() - year;
    const notPastBirthday = (today.getMonth() + 1 < month) || (today.getMonth() + 1 === month && today.getDate() < day);
    if (notPastBirthday)
        age--;
    return age;
}

function calculateDaysUntilBirthday(month, day, today) {
    // In non-leap years, February 29 is treated as March 1,
    // because celebrating a birthday later is preferable
    // to celebrating it earlier.
    let nextBirthday = new Date(today.getFullYear(), month - 1, day);
    if (nextBirthday < today) {
        nextBirthday = new Date(today.getFullYear() + 1, month - 1, day);
    }
    const difference = nextBirthday - today;
    const msPerDay = 24 * 60 * 60 * 1000;
    return Math.round(difference / msPerDay);
}

if (!isValidDateFormat(birthDateStr)) {
    console.log("Invalid date format!");
} else {
    const [year, month, day] = birthDateStr.trim().split("-").map(Number);

    if (!isValidBirthDate(year, month, day)) {
        console.log("Invalid birth date!");
    } else {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const ageElement = document.createElement("p");
        ageElement.textContent = `Age: ${calculateAge(year, month, day, today)}`;
        dateBoard.append(ageElement);

        const daysUntilBirthdayElement = document.createElement("p");
        daysUntilBirthdayElement.textContent = `Days until next birthday: ${calculateDaysUntilBirthday(month, day, today)}`;
        dateBoard.append(daysUntilBirthdayElement);
    }
}


