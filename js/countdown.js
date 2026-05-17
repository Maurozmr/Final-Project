/* Javascript for countdown clock */
/* Created by Mauricio Zamora */

runClock();
setInterval(runClock, 1000);

/* Function to create and run the countdown clock */
function runClock() {

    /* Store the current date and time */
    var currentDay = new Date();

    var dateStr = currentDay.toLocaleDateString();
    var timeStr = currentDay.toLocaleTimeString();

    /* Display the current date and time */
    document.getElementById("dateNow").innerHTML =
    dateStr + "<br />" + timeStr;

    /* Set the competition date */
    var competitionDate = new Date("July 4, 2026 12:00:00");

    /* Calculate the time remaining */
    var timeLeft = competitionDate - currentDay;

    /* Calculate days */
    var daysLeft = timeLeft / (1000 * 60 * 60 * 24);

    /* Calculate hours */
    var hrsLeft = (daysLeft - Math.floor(daysLeft)) * 24;

    /* Calculate minutes */
    var minsLeft = (hrsLeft - Math.floor(hrsLeft)) * 60;

    /* Calculate seconds */
    var secsLeft = (minsLeft - Math.floor(minsLeft)) * 60;

    /* Display countdown */
    document.getElementById("days").textContent =
    Math.floor(daysLeft);

    document.getElementById("hrs").textContent =
    Math.floor(hrsLeft);

    document.getElementById("mins").textContent =
    Math.floor(minsLeft);

    document.getElementById("secs").textContent =
    Math.floor(secsLeft);
}