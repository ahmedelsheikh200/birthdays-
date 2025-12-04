const fs = require('fs');
const path = require('path');
const fileContent = path.join(__dirname, "../data/data.json");

exports.getbirthdays = (req, res, next) => {
    fs.readFile(fileContent, (err, data) => {
        if (err && err.code === "ENOENT") {
            return res.render("birthdays", {
                title: "Who is next?",
                data: []
            });
        }

        let myBirthdays = JSON.parse(data);
        const today = new Date();
        let myDates = [];

        myBirthdays.forEach(item => {

            // JSON contains:  "2003-07-03"  → year-month-day
            let [year, month, day] = item.date.split('-').map(Number);

            // next birthday THIS year
            let nextBirthday = new Date(today.getFullYear(), month - 1, day);

            // if birthday already passed → move to next year
            if (nextBirthday < today) {
                nextBirthday.setFullYear(today.getFullYear() + 1);
            }

            // difference in days
            const diffDays = Math.ceil(
                (nextBirthday - today) / (1000 * 60 * 60 * 24)
            );

            myDates.push({
                name: item.name,
                date: item.date,
                daysLeft: diffDays
            });
        });

        // sort by nearest birthday
        myDates.sort((a, b) => a.daysLeft - b.daysLeft);

        res.render("birthdays", {
            title: "Who is next?",
            data: myDates
        });
    });
};
