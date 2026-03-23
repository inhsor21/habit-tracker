var date = new Date();
console.log(date);

var currentMonth = date.getMonth();
var currentDay = date.getDay();
var currentDate = date.getDate();
var currentYear = date.getFullYear();

console.log(currentMonth);
console.log(currentDay);
console.log(currentDate);
console.log(currentYear);

var months = [
    "January", 
    "February", 
    "March", 
    "April", 
    "May", 
    "June", 
    "July", 
    "August", 
    "September", 
    "October", 
    "November", 
    "December",
];

var title = document.getElementById("title");
title.innerHTML = months[currentMonth];

var habitTitle = document.getElementById("habitTitle");
var savedHabit = localStorage.getItem("habitName");
if (savedHabit !== null) 
{
    habitTitle.innerHTML = savedHabit;
}
habitTitle.onclick = function()
{
    let habits = prompt("What is your habit for today?", habitTitle.innerHTML); 
    
    if(habits !== null && habits.trim().length > 0)
    {
        habitTitle.innerHTML = habits;
        localStorage.setItem("habitName", habits);
    }
}

var daysInAMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
var daysInThisMonth = daysInAMonth[currentMonth];
var completedDayColor = "#2563eb";
var completedDayTextColor = "#ffffff";
var defaultDayColor = "#ffffff";
var defaultDayTextColor = "#222222";

var daysCompleted = 0;
var totalDays = document.getElementById("totalDays");

var dayCount = 0;
var rowCount = 0;
var days = document.getElementsByClassName("days");
for(var i=0; i<days.length; i++)
{
    var day = days[rowCount].getElementsByClassName("day");
    for(var j=0; j<day.length; j++)
    {
        console.log(dayCount);
        if(dayCount == currentDate - 1)
        {
            day[j].style.color = "#1d4ed8";
            day[j].style.border = "2px solid #2563eb";
        }

        if(dayCount < daysInThisMonth)
        {
            day[j].innerHTML = dayCount + 1;
            day[j].setAttribute("id", "day" + (dayCount + 1));
            dayCount++;
        }
        else
        {
            day[j].innerHTML = "";
            day[j].setAttribute("style", "background-color: #93c5fd;")
        }
    }
    rowCount++;
}

var completed = new Array(31);
for(var i=0; i<dayCount; i++)
{
    var tempString = "" + (currentMonth + 1) + "-" + (i + 1) + "-" + currentYear;
    console.log("storing date: " + tempString);
    var tempDay = localStorage.getItem(tempString);
    console.log(tempDay);
    if(tempDay == null || tempDay == "false")
    {
        localStorage.setItem(tempString, "false");
    }
    else if(tempDay == "true")
    {
        daysCompleted++;
    }
    totalDays.innerHTML = daysCompleted + "/" + daysInThisMonth;
}
console.log("completed array: " + completed);
console.log("total days: " + daysCompleted);

for(var i=0; i<currentDate; i++)
{
    var tempString = "" + (currentMonth + 1) + "-" + (i + 1) + "-" + currentYear;
    console.log(tempString);

    var chosenDay = localStorage.getItem(tempString);
    console.log(i + 1 + ": " + chosenDay);
    var chosenDayDiv = document.getElementById("day" + (i + 1));
    if(chosenDay === "true")
    {
        chosenDayDiv.style.backgroundColor = completedDayColor;
        chosenDayDiv.style.color = completedDayTextColor;
        chosenDayDiv.style.border = "2px solid #1d4ed8";
    }
    else if(chosenDay === "false")
    {
        chosenDayDiv.style.backgroundColor = defaultDayColor;
        chosenDayDiv.style.color = defaultDayTextColor;
    }
}

var dayDivs = document.querySelectorAll(".day");
for(var i=0; i<currentDate; i++)
{
    dayDivs[i].onclick = function(e)
    {
        var num = e.target.innerText;
        var selectedDate = document.getElementById(e.target.id);
        var storageString = "" + (currentMonth + 1) + "-" + num + "-" + currentYear;
        
        if(localStorage.getItem(storageString) === "false")
        {
            selectedDate.style.backgroundColor = completedDayColor;
            selectedDate.style.color = completedDayTextColor;
            selectedDate.style.border = "2px solid #1d4ed8";
            localStorage.setItem(storageString, "true");
            daysCompleted++;
        }
        else if(localStorage.getItem(storageString) === "true")
        {
            selectedDate.style.backgroundColor = defaultDayColor;
            selectedDate.style.color = defaultDayTextColor;
            selectedDate.style.border = "1px solid #cccccc";
            localStorage.setItem(storageString, "false");
            daysCompleted--;
        }
        totalDays.innerHTML = daysCompleted + "/" + daysInThisMonth;
        console.log(daysCompleted, currentDate);

        if(daysCompleted == daysInThisMonth)
        {
            alert("Congratulations! You have completed your habit for the month!");
        }
    }
}

var resetButton = document.getElementById("resetButton");
resetButton.onclick = function()
{
    for( var i=0; i<dayCount; i++)
    {
        var tempStrings = "" + (currentMonth + 1) + "-" + (i + 1) + "-" + currentYear;
        console.log(tempStrings)
        localStorage.setItem(tempStrings, "false");
        var curDay = document.getElementById("day" + (i + 1));
        curDay.style.backgroundColor = defaultDayColor;
        curDay.style.color = defaultDayTextColor;
        curDay.style.border = "1px solid #cccccc";
    }
    daysCompleted = 0;
    totalDays.innerHTML = daysCompleted + "/" + daysInThisMonth;

};