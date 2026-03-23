var date = new Date();

var currentMonth = date.getMonth();
var currentDay = date.getDay();
var currentDate = date.getDate();
var currentYear = date.getFullYear();

var months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];

var title = document.getElementById("title");
title.innerHTML = months[currentMonth];

var habitTitle = document.getElementById("habitTitle");

var savedHabit = localStorage.getItem("habitName");
if (savedHabit !== null)
{
    habitTitle.innerHTML = savedHabit;
}

habitTitle.onclick = function ()
{
    let habits = prompt("What is your habit for this month?", habitTitle.innerHTML);

    if (habits !== null && habits.trim().length > 0)
    {
        habitTitle.innerHTML = habits;
        localStorage.setItem("habitName", habits);
    }
};

var daysInAMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
var daysInThisMonth = daysInAMonth[currentMonth];

var completedDayColor = "#2563eb";
var completedDayTextColor = "#ffffff";
var defaultDayColor = "#ffffff";
var defaultDayTextColor = "#222222";
var todayBorderColor = "#2563eb";
var normalBorderColor = "#cccccc";

var daysCompleted = 0;
var totalDays = document.getElementById("totalDays");

var progressContainer = document.createElement("div");
progressContainer.style.width = "400px";
progressContainer.style.height = "8px";
progressContainer.style.background = "#bfdbfe";
progressContainer.style.borderRadius = "10px";
progressContainer.style.margin = "20px auto";

var progressBar = document.createElement("div");
progressBar.style.height = "100%";
progressBar.style.width = "0%";
progressBar.style.background = "linear-gradient(90deg, #2563eb, #0ea5e9)";
progressBar.style.borderRadius = "10px";
progressBar.style.transition = "width 0.3s ease";

progressContainer.appendChild(progressBar);

var streakText = document.createElement("p");
streakText.style.textAlign = "center";
streakText.style.color = "#1e3a8a";
streakText.style.fontSize = "24px";
streakText.innerHTML = "🩵 Streak: 0";

var container = document.getElementById("calendarContainer");
var resetButton = document.getElementById("resetButton");

container.parentNode.insertBefore(progressContainer, resetButton);
container.parentNode.insertBefore(streakText, resetButton);

function applyDayBaseStyle(dayElement, dayNumber)
{
    dayElement.style.color = defaultDayTextColor;

    if (dayNumber === currentDate)
    {
        dayElement.style.border = "2px solid " + todayBorderColor;
    }
    else
    {
        dayElement.style.border = "1px solid " + normalBorderColor;
    }
}

var dayCount = 0;
var rowCount = 0;
var days = document.getElementsByClassName("days");

for (var i = 0; i < days.length; i++)
{
    var day = days[rowCount].getElementsByClassName("day");

    for (var j = 0; j < day.length; j++)
    {
        if (dayCount < daysInThisMonth)
        {
            day[j].innerHTML = dayCount + 1;
            day[j].setAttribute("id", "day" + (dayCount + 1));
            applyDayBaseStyle(day[j], dayCount + 1);
            dayCount++;
        }
        else
        {
            day[j].innerHTML = "";
            day[j].setAttribute("style", "background-color: #93c5fd;");
        }
    }

    rowCount++;
}

for (var i = 0; i < dayCount; i++)
{
    var tempString = "" + (currentMonth + 1) + "-" + (i + 1) + "-" + currentYear;

    var tempDay = localStorage.getItem(tempString);

    if (tempDay == null || tempDay == "false")
    {
        localStorage.setItem(tempString, "false");
    }
    else if (tempDay == "true")
    {
        daysCompleted++;
    }

    totalDays.innerHTML = daysCompleted + "/" + daysInThisMonth;
    updateProgress();
    updateStreak();
}

for (var i = 0; i < currentDate; i++)
{
    var tempString = "" + (currentMonth + 1) + "-" + (i + 1) + "-" + currentYear;

    var chosenDay = localStorage.getItem(tempString);
    var chosenDayDiv = document.getElementById("day" + (i + 1));

    if (chosenDay === "true")
    {
        chosenDayDiv.style.backgroundColor = completedDayColor;
        chosenDayDiv.style.color = completedDayTextColor;
        chosenDayDiv.style.border = "2px solid #1d4ed8";
    }
    else
    {
        chosenDayDiv.style.backgroundColor = defaultDayColor;
        applyDayBaseStyle(chosenDayDiv, i + 1);
    }
}

var dayDivs = document.querySelectorAll(".day");

for (var i = 0; i < currentDate; i++)
{
    dayDivs[i].onclick = function (e)
    {
        var num = Number(e.target.innerText);
        var selectedDate = document.getElementById(e.target.id);
        var storageString = "" + (currentMonth + 1) + "-" + num + "-" + currentYear;

        if (localStorage.getItem(storageString) === "false")
        {
            selectedDate.style.backgroundColor = completedDayColor;
            selectedDate.style.color = completedDayTextColor;
            selectedDate.style.border = "2px solid #1d4ed8";
            localStorage.setItem(storageString, "true");
            daysCompleted++;
        }
        else
        {
            selectedDate.style.backgroundColor = defaultDayColor;
            applyDayBaseStyle(selectedDate, num);
            localStorage.setItem(storageString, "false");
            daysCompleted--;
        }

        totalDays.innerHTML = daysCompleted + "/" + daysInThisMonth;
        updateProgress();
        updateStreak();

        if (daysCompleted == daysInThisMonth)
        {
            alert("Congratulations! You have completed your habit for the month!");
        }
    };
}

function calculateStreak()
{
    let streak = 0;

    for (let i = currentDate; i >= 1; i--)
    {
        let tempString = "" + (currentMonth + 1) + "-" + i + "-" + currentYear;

        let status = localStorage.getItem(tempString);

        if (status === "true")
        {
            streak++;
        }
        else
        {
            break;
        }
    }

    return streak;
}

function updateProgress()
{
    let percent = (daysCompleted / daysInThisMonth) * 100;
    progressBar.style.width = percent + "%";
}

function updateStreak()
{
    let streak = calculateStreak();
    streakText.innerHTML = "🩵 Streak: " + streak;
}

resetButton.onclick = function ()
{
    for (var i = 0; i < dayCount; i++)
    {
        var tempStrings = "" + (currentMonth + 1) + "-" + (i + 1) + "-" + currentYear;

        localStorage.setItem(tempStrings, "false");

        var curDay = document.getElementById("day" + (i + 1));
        curDay.style.backgroundColor = defaultDayColor;
        applyDayBaseStyle(curDay, i + 1);
    }

    daysCompleted = 0;
    totalDays.innerHTML = daysCompleted + "/" + daysInThisMonth;
    updateProgress();
    updateStreak();
};
