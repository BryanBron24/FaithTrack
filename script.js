
/* =================================
   FAITHTRACK - JAVASCRIPT
================================= */


/* =================================
   1. INITIAL DATA AND STORAGE
================================= */

// Default nutrition values
let protein = 0;
let carbohydrates = 0;
let fat = 0;
let totalCalories = 0;

// Load saved weight
let currentWeight =
    Number(localStorage.getItem("currentWeight")) || 150;

// Load saved workout count
let workoutCount =
    Number(localStorage.getItem("workoutCount")) || 0;

// Load saved weight history
let weightHistory = JSON.parse(
    localStorage.getItem("weightHistory") || "[]"
);

// Load saved weekly planner
let weeklyPlanner = JSON.parse(
    localStorage.getItem("weeklyPlanner") || "{}"
);


/* =================================
   2. LOAD SAVED NUTRITION
================================= */

protein = Number(localStorage.getItem("protein")) || 0;

carbohydrates = Number(localStorage.getItem("carbohydrates")) || 0;

fat = Number(localStorage.getItem("fat")) || 0;

totalCalories = Number(localStorage.getItem("totalCalories")) || 0;


/* =================================
   3. NUTRITION CALCULATOR
================================= */

const nutritionForm = document.getElementById("nutritionForm");

nutritionForm.addEventListener("submit", function (event) {

    event.preventDefault();

    // Get values from HTML inputs
    protein = Number(document.getElementById("protein").value);

    carbohydrates = Number(document.getElementById("carbohydrates").value);

    fat = Number(document.getElementById("fat").value);

    // Validate values
    if (
        !Number.isFinite(protein) ||
        !Number.isFinite(carbohydrates) ||
        !Number.isFinite(fat) ||
        protein < 0 ||
        carbohydrates < 0 ||
        fat < 0
    ) {
        alert("Please enter valid nutrition values.");
        return;
    }

    // Calculate calories
    let proteinCalories = protein * 4;

    let carbohydrateCalories = carbohydrates * 4;

    let fatCalories = fat * 9;

    totalCalories =
        proteinCalories + carbohydrateCalories + fatCalories;

    // Save nutrition information
    localStorage.setItem("protein", protein);

    localStorage.setItem("carbohydrates", carbohydrates);

    localStorage.setItem("fat", fat);

    localStorage.setItem("totalCalories", totalCalories);

    // Display results
    displayNutrition();

    // Update dashboard
    updateDashboard();

});


/* =================================
   4. DISPLAY NUTRITION RESULTS
================================= */

function displayNutrition() {

    document.getElementById("totalCalories").textContent =
        totalCalories.toLocaleString() + " kcal";

    document.getElementById("totalProtein").textContent =
        protein + " g";

    document.getElementById("totalCarbs").textContent =
        carbohydrates + " g";

    document.getElementById("totalFat").textContent =
        fat + " g";

}


/* =================================
   5. WEIGHT TRACKER
================================= */

const weightForm = document.getElementById("weightForm");

weightForm.addEventListener("submit", function (event) {

    event.preventDefault();

    // Get new weight
    let newWeight = Number(
        document.getElementById("weightInput").value
    );

    // Validate weight
    if (!Number.isFinite(newWeight) || newWeight <= 0) {

        alert("Please enter a valid weight.");

        return;

    }

    // Update current weight
    currentWeight = newWeight;

    // Create weight record
    let weightEntry = {
        weight: currentWeight,
        date: new Date().toLocaleDateString()
    };

    // Add record to history
    weightHistory.push(weightEntry);

    // Save information
    localStorage.setItem("currentWeight", currentWeight);

    localStorage.setItem(
        "weightHistory",
        JSON.stringify(weightHistory)
    );

    // Clear form
    weightForm.reset();

    // Update website
    displayWeightHistory();

    updateDashboard();

});


/* =================================
   6. DISPLAY WEIGHT HISTORY
================================= */

function displayWeightHistory() {

    const historyList = document.getElementById("weightHistory");

    // Clear existing history
    historyList.innerHTML = "";

    // Display newest entries first
    [...weightHistory].reverse().forEach(function (entry) {

        let listItem = document.createElement("li");

        listItem.textContent =
            entry.date + " - " + entry.weight + " lbs";

        historyList.appendChild(listItem);

    });

    // Display current weight
    document.getElementById("currentWeight").textContent =
        currentWeight + " lbs";

}


/* =================================
   7. WORKOUT LIBRARY
================================= */

let workouts = {

    Chest: [
        "Bench Press",
        "Incline Dumbbell Press",
        "Push-ups",
        "Dumbbell Flyes"
    ],

    Back: [
        "Pull-ups",
        "Dumbbell Rows",
        "Deadlifts",
        "Lat Pulldowns"
    ],

    Legs: [
        "Squats",
        "Lunges",
        "Romanian Deadlifts",
        "Leg Press"
    ],

    Shoulders: [
        "Shoulder Press",
        "Lateral Raises",
        "Front Raises",
        "Rear Delt Flyes"
    ],

    Arms: [
        "Bicep Curls",
        "Hammer Curls",
        "Tricep Extensions",
        "Tricep Pushdowns"
    ],

    Core: [
        "Planks",
        "Crunches",
        "Leg Raises",
        "Russian Twists"
    ]

};

console.log("FAITHTRACK WORKOUT LIBRARY");

for (let muscleGroup in workouts) {

    console.log(muscleGroup);

    workouts[muscleGroup].forEach(function (exercise) {

        console.log(" - " + exercise);

    });

}


/* =================================
   8. COMPLETE WORKOUT
================================= */

const completeWorkoutButton =
    document.getElementById("completeWorkoutButton");

completeWorkoutButton.addEventListener("click", function () {

    // Increase completed workout count
    workoutCount++;

    // Save workout count
    localStorage.setItem("workoutCount", workoutCount);

    // Update dashboard
    updateDashboard();

    // Display confirmation
    document.getElementById("workoutMessage").textContent =
        "Workout completed! Keep up the consistency.";

});


/* =================================
   9. WEEKLY WORKOUT PLANNER
================================= */

const plannerForm = document.getElementById("plannerForm");

plannerForm.addEventListener("submit", function (event) {

    event.preventDefault();

    // Get selected day and workout
    let selectedDay = document.getElementById("day").value;

    let selectedWorkout = document.getElementById("workout").value.trim();

    // Validate workout
    if (selectedWorkout === "") {

        alert("Please enter a workout.");

        return;

    }

    // Save workout to selected day
    weeklyPlanner[selectedDay] = selectedWorkout;

    // Save planner
    localStorage.setItem(
        "weeklyPlanner",
        JSON.stringify(weeklyPlanner)
    );

    // Clear form
    plannerForm.reset();

    // Update schedule
    displayWeeklyPlanner();

});


/* =================================
   10. DISPLAY WEEKLY PLANNER
================================= */

function displayWeeklyPlanner() {

    const scheduleList =
        document.getElementById("weeklySchedule");

    // Clear existing schedule
    scheduleList.innerHTML = "";

    // Days of the week
    let days = [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
    ];

    // Display each day
    days.forEach(function (day) {

        let listItem = document.createElement("li");

        let workout = weeklyPlanner[day] || "Rest";

        listItem.textContent = day + ": " + workout;

        scheduleList.appendChild(listItem);

    });

}


/* =================================
   11. DASHBOARD UPDATES
================================= */

function updateDashboard() {

    // Update calories
    document.getElementById("dashboardCalories").textContent =
        totalCalories.toLocaleString();

    // Update protein
    document.getElementById("dashboardProtein").textContent =
        protein;

    // Update completed workouts
    document.getElementById("dashboardWorkouts").textContent =
        workoutCount;

    // Update weight
    document.getElementById("dashboardWeight").textContent =
        currentWeight;

}


/* =================================
   12. RESET FAITHTRACK DATA
================================= */

const resetButton = document.getElementById("resetButton");

resetButton.addEventListener("click", function () {

    // Ask for confirmation
    let confirmReset = confirm(
        "Are you sure you want to erase all your FaithTrack data?"
    );

    if (confirmReset) {

        // Remove only FaithTrack information
        localStorage.removeItem("currentWeight");

        localStorage.removeItem("weightHistory");

        localStorage.removeItem("weeklyPlanner");

        localStorage.removeItem("workoutCount");

        localStorage.removeItem("protein");

        localStorage.removeItem("carbohydrates");

        localStorage.removeItem("fat");

        localStorage.removeItem("totalCalories");

        // Reload website with default values
        location.reload();

    }

});


/* =================================
   13. INITIALIZE APPLICATION
================================= */

// Display saved nutrition
displayNutrition();

// Display saved weight history
displayWeightHistory();

// Display saved weekly schedule
displayWeeklyPlanner();

// Update dashboard
updateDashboard();


