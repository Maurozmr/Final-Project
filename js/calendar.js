/* Javascript for Event calendar*/
/* Name: Mauricio Zamora */

/* Set the date displayed in the calendar */
var thisDay = new Date();

/* Events for the month */
var dayEvent = [];

dayEvent[2]  = "<br><span class='event'>Morning HIIT Session</span>";
dayEvent[4]  = "<br><span class='event'>Group Cardio</span>";
dayEvent[6]  = "<br><span class='event'>Personal Training Sessions</span>";
dayEvent[8]  = "<br><span class='event'>HIIT Conditioning</span>";
dayEvent[10] = "<br><span class='event'>Strength Training Workshop</span>";
dayEvent[12] = "<br><span class='event'>Athlete Performance Training</span>";
dayEvent[14] = "<br><span class='event'>Push Day Training</span>";
dayEvent[16] = "<br><span class='event'>Cardio Blast Session</span>";
dayEvent[18] = "<br><span class='event'>Nutrition Seminar</span>";
dayEvent[20] = "<br><span class='event'>Pull Day Workout</span>";
dayEvent[22] = "<br><span class='event'>Beginner Fitness Workshop</span>";
dayEvent[24] = "<br><span class='event'>Personal Training Sessions</span>";
dayEvent[26] = "<br><span class='event'>Saturday Bootcamp</span>";
dayEvent[28] = "<br><span class='event'>Speed & Agility Training</span>";
dayEvent[30] = "<br><span class='event'>Functional Fitness Circuit</span>";

/* Write the calendar to the element with the id "calendar" */
document.getElementById("calendar").innerHTML = createCalendar(thisDay);

/* Function to generate the calendar table */
function createCalendar(calDate) {
    var calendarHTML = "<table id='calendar_table'>";
    calendarHTML += calCaption(calDate);
    calendarHTML += calWeekdayRow();
    calendarHTML += calDays(calDate);
    calendarHTML += "</table>";

    return calendarHTML;
}

/* Function to write the calendar caption */
function calCaption(calDate) {

    var monthName = [
        "January", "February", "March", "April",
        "May", "June", "July", "August",
        "September", "October", "November", "December"
    ];

    var thisMonth = calDate.getMonth();
    var thisYear = calDate.getFullYear();

    return "<caption>" + monthName[thisMonth] + " " + thisYear + "</caption>";
}

/* Function to write a table row of weekdays abbreviations */
function calWeekdayRow() {

    var dayName = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
    var rowHTML = "<tr>";

    for (var i = 0; i < dayName.length; i++) {
        rowHTML += "<th class='calendar_weekdays'>" + dayName[i] + "</th>";
    }

    rowHTML += "</tr>";
    return rowHTML;
}

/* Function to calculate the number of days in the month */
function daysInMonth(calDate) {

    var dayCount = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

    var thisYear = calDate.getFullYear();
    var thisMonth = calDate.getMonth();

    if (thisYear % 4 === 0) {
        if ((thisYear % 100 !== 0) || (thisYear % 400 === 0)) {
            dayCount[1] = 29;
        }
    }

    return dayCount[thisMonth];
}

/* Function to write table rows for each day of the month */
function calDays(calDate) {

    var day = new Date(calDate.getFullYear(), calDate.getMonth(), 1);
    var weekDay = day.getDay();

    var htmlCode = "<tr>";

    for (var i = 0; i < weekDay; i++) {
        htmlCode += "<td></td>";
    }

    var totalDays = daysInMonth(calDate);
    var highlightDay = calDate.getDate();

    for (var i = 1; i <= totalDays; i++) {
        day.setDate(i);
        weekDay = day.getDay();

        if (weekDay === 0 && i !== 1) {
            htmlCode += "<tr>";
        }

        if (i === highlightDay) {
            htmlCode += "<td class='calendar_dates' id='calendar_today'>" + i + (dayEvent[i] || "") + "</td>";
        } else {
            htmlCode += "<td class='calendar_dates'>" + i + (dayEvent[i] || "") + "</td>";
        }

        if (weekDay === 6) {
            htmlCode += "</tr>";
        }
    }

    if (weekDay !== 6) {
        for (var j = weekDay + 1; j <= 6; j++) {
            htmlCode += "<td></td>";
        }
        htmlCode += "</tr>";
    }

    return htmlCode;
}