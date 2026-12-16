const button = document.getElementById("calculate");

function calculate() {
    const projects = document.getElementById("project-number").value;
    const deadline = document.getElementById("project-date").value;
    const sleep = document.getElementById("sleep-number").value;
    const nonAllotted = document.getElementById("non-allotted-number").value;

    if (projects == "" || deadline == "" || sleep == "" || nonAllotted == "") {
        error("Please input all required data.");
    } else if (Number(sleep) < 0 || Number(nonAllotted) < 0) {
        error("Woah, woah, woah! Slow down there buster. You think we've got a time machine? Shouldn't have procrastinated.");
    } else if (Number(sleep) + Number(nonAllotted) > 24) {
        error("It seems you don't have enough time in your day to go through with these projects. Maybe be less ambitious.");
    } else if (Number(projects) <= 0) {
        error("You've gotta be bored, right?");
    } else {
        const deadlineHours = (Math.round(((new Date(deadline).getTime() + 86400000 /*11:59pm*/ + 21600000 /*CST*/) - Date.now()) / 3600000));
        const deadlineDays = Math.floor(deadlineHours / 24) + 1;

        if (deadlineHours < 0) {
            error("Your deadline has already passed. Shucks.");
        } else {
            const usableHours = deadlineHours - ((deadlineDays - 1) * sleep) - (deadlineDays * nonAllotted);
            const perProject = usableHours / projects;
            const perDay = perProject / deadlineDays

            document.getElementById("response").style.color = "white";
            document.getElementById("response").textContent = "With the " + usableHours + " hours you have (" + ((deadlineDays - 1) * sleep) + " hour[s] of sleep and " + (deadlineDays * nonAllotted) + " non-allotted hour[s]), you should spend " + (Math.round(perProject * 100) / 100) + " hour(s) per project or " + (Math.round(perDay * 100) / 100) + " hours per project per day";
        }
    }
}

button.addEventListener("click", calculate);

function error(response) {
    document.getElementById("response").style.color = "red";
    document.getElementById("response").textContent = "Error: " + response;
}