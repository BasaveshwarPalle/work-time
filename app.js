/* can change later*/
const SAFETY_MINUTES = 1;
const DEFAULT_HOURS = 7;
const DEFAULT_MINUTES = 15;
const MINUTES_IN_DAY = 24*60;

const hoursSelect = document.getElementById("hours");
const minutesSelect = document.getElementById("minutes");
const inTimeInput = document.getElementById("inTime");
const emptyMessage = document.getElementById("emptyMessage");
const result = document.getElementById("result");
const outClock = document.getElementById("outClock");
const outPeriod = document.getElementById("outPeriod");
const nextDay = document.getElementById("nextDay");
const explanation = document.getElementById("explanation"); 

/* fill dropdown */
function fillSelect(select, from, to ) {
    for(let number = from; number <= to; number++) {
        select.add(new Option(number, number));
    }
}

fillSelect(hoursSelect, 0, 23);
fillSelect(minutesSelect, 0, 59);
/** [Existed previouly here] -- hoursSelect.value = DEFAULT_HOURS;
minutesSelect.value = DEFAULT_MINUTES;**/




/* time calculation */

function toMinutes(time) {
    const [hours, minutes] = time.split(":").map(Number);
    return hours*60+minutes;

}

function toClock(totalMinutes) {
    const time = totalMinutes % MINUTES_IN_DAY;
    const hours = Math.floor(time / 60);
    const minutes = String(time % 60).padStart(2, "0");
    return {
        clock: `${hours % 12 || 12}:${minutes}`,
        period: hours<12 ? "AM" : "PM",
    };
}

/* show answer */
function update() {
    const workMinutes = Number(hoursSelect.value)*60 + Number(minutesSelect.value);
    const inTime = inTimeInput.value;
    const ready = inTime !== ""&& workMinutes > 0;

    emptyMessage.hidden = ready;
    result.hidden = !ready;
    if (!ready) return;

    const complete = toMinutes(inTime) + workMinutes;
    const out = complete + SAFETY_MINUTES;
    const completeTime = toClock(complete);
    const outTime = toClock(out);

    outClock.textContent = outTime.clock;
    outPeriod.textContent = outTime.period;
    nextDay.hidden = out < MINUTES_IN_DAY;
    explanation.textContent = 
        `Your work time is complete at ${completeTime.clock} ${completeTime.period}. ` +
        `This adds ${SAFETY_MINUTES} minute to be safe.`;

}

function save() {
    const answers = {
        hours: hoursSelect.value,
        minutes: minutesSelect.value,
        inTime: inTimeInput.value,
        day: new Date().toDateString(),
    };
    localStorage.setItem("workTime", JSON.stringify(answers));
}

function load() 
{
    const saved = JSON.parse(localStorage.getItem("workTime"));

    if (saved === null) {
        hoursSelect.value = DEFAULT_HOURS;
        minutesSelect.value = DEFAULT_MINUTES;
        return;
    }

    const today = new Date().toDateString();
    hoursSelect.value = saved.hours;
    minutesSelect.value = saved.minutes;
    inTimeInput.value = saved.day === today ? saved.inTime: "";
}

/* when answer changes*/
function answerChanged() {
    update();
    save();
}

hoursSelect.addEventListener("input", answerChanged);
minutesSelect.addEventListener("input", answerChanged);
inTimeInput.addEventListener("input", answerChanged);

/* when revisit */
document.addEventListener("visibilitychange", () => {
    if(document.visibilityState === "visible") {
        load();
        update();
    }
});

/* start app */
load();
update();
