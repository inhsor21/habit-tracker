# Habit Tracker

A simple habit tracker web app I built to track daily consistency for a month.  
You can mark days as completed, see your progress, and maintain a streak.


## What it does

- Shows a monthly calendar based on the current date  
- Lets you click on days to mark them complete/incomplete  
- Saves all data using localStorage (so it doesn’t reset on refresh)  
- Shows total progress (like 15/31 days completed)  
- Tracks your current streak (continuous days without missing)  
- Includes a progress bar for visual feedback  
- You can also change the habit title  

## How it works

Each day is stored in localStorage using a format like:

3-21-2026  (MM-DD-YYYY)

When the page loads, it checks which days were completed and updates the UI accordingly.

The streak is calculated by going backwards from today and counting how many continuous days are completed until a break is found.


## Tech used

- HTML  
- CSS  
- JavaScript  


## Note

This project was initially built by following a tutorial to understand the basic structure and logic.  
After that, I modified and extended it on my own: including redesigning the UI, improving the JavaScript logic, and adding features like the streak counter and progress bar.


## Why I made this

I wanted to build something simple but actually useful, while practicing JavaScript concepts like DOM manipulation and localStorage.


## Author

Roshni B