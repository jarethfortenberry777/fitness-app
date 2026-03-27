// ================= EXERCISE DATABASE =================
const exercises = [
{ name:"Barbell Bench Press", type:"push", muscle:"chest"},
{ name:"Dumbbell Fly", type:"push", muscle:"chest"},
{ name:"Incline Dumbbell Press", type:"push", muscle:"chest"},
{ name:"Push-Up", type:"push", muscle:"chest"},
{ name:"Overhead Shoulder Press", type:"push", muscle:"shoulders"},
{ name:"Lateral Raises", type:"push", muscle:"shoulders"},
{ name:"Front Raises", type:"push", muscle:"shoulders"},
{ name:"Arnold Press", type:"push", muscle:"shoulders"},
{ name:"Bicep Curl", type:"pull", muscle:"arms"},
{ name:"Hammer Curl", type:"pull", muscle:"arms"},
{ name:"Concentration Curls", type:"pull", muscle:"arms"},
{ name:"Tricep Pushdown", type:"push", muscle:"arms"},
{ name:"Overhead Tricep Extension", type:"push", muscle:"arms"},
{ name:"Close-Grip Bench Press", type:"push", muscle:"arms"},
{ name:"Pull-Up", type:"pull", muscle:"back"},
{ name:"Chin-Up", type:"pull", muscle:"back"},
{ name:"Barbell Row", type:"pull", muscle:"back"},
{ name:"Dumbbell Row", type:"pull", muscle:"back"},
{ name:"Face Pull", type:"pull", muscle:"shoulders"},
{ name:"Rear Delt Fly", type:"pull", muscle:"shoulders"},
{ name:"Cable Lat Pulldown", type:"pull", muscle:"back"},
{ name:"Seated Cable Row", type:"pull", muscle:"back"},
{ name:"Dumbbell Hammer Curl", type:"pull", muscle:"arms"},
{ name:"Preacher Curl", type:"pull", muscle:"arms"},
{ name:"Reverse Curl", type:"pull", muscle:"arms"},
{ name:"Squat", type:"legs", muscle:"quads"},
{ name:"Front Squat", type:"legs", muscle:"quads"},
{ name:"Romanian Deadlift", type:"legs", muscle:"hamstrings"},
{ name:"Leg Press", type:"legs", muscle:"quads"},
{ name:"Lunges", type:"legs", muscle:"quads"},
{ name:"Step-Ups", type:"legs", muscle:"quads"},
{ name:"Hamstring Curl", type:"legs", muscle:"hamstrings"},
{ name:"Calf Raise", type:"legs", muscle:"calves"},
{ name:"Bulgarian Split Squat", type:"legs", muscle:"quads"},
{ name:"Glute Bridge", type:"legs", muscle:"glutes"},
{ name:"Plank", type:"core", muscle:"core"},
{ name:"Side Plank", type:"core", muscle:"core"},
{ name:"Russian Twist", type:"core", muscle:"core"},
{ name:"Hanging Leg Raise", type:"core", muscle:"core"},
{ name:"Bicycle Crunch", type:"core", muscle:"core"},
{ name:"V-Ups", type:"core", muscle:"core"},
{ name:"Mountain Climbers", type:"core", muscle:"core"}
];

// ================= GOAL SETTINGS =================
const goals = {
gain: {percentMin:0.70, percentMax:0.85, reps:"6-10", protein:1, carbs:2, fat:0.4},
maintain: {percentMin:0.60, percentMax:0.75, reps:"8-12", protein:1, carbs:1.5, fat:0.4},
tone: {percentMin:0.40, percentMax:0.60, reps:"12-20", protein:1, carbs:1, fat:0.3}
};

// ================= SAVE PROFILE =================
function saveProfile(profile){
localStorage.setItem("fitnessProfile", JSON.stringify(profile));
}

function loadProfile(){
return JSON.parse(localStorage.getItem("fitnessProfile"));
}

// ================= SHUFFLE FUNCTION =================
function shuffle(array){
for(let i = array.length - 1; i > 0; i--){
const j = Math.floor(Math.random() * (i + 1));
[array[i], array[j]] = [array[j], array[i]];
}
return array;
}

// ================= WORKOUT GENERATOR =================
function generateWorkout(){
const name = document.getElementById("name").value;
const weight = parseFloat(document.getElementById("weight").value);
const days = parseInt(document.getElementById("trainingDays").value);
const goal = document.getElementById("goal").value;

const profile = {name, weight, days, goal};
saveProfile(profile);

let split;
if(days === 2 || days === 4) split = "full";
if(days === 3 || days === 6) split = "ppl";
if(days === 5) split = "bro";

const workout = [];
const usedMuscles = new Set();
const usedExercises = new Set();

let filtered = shuffle([...exercises]);

filtered.forEach(ex => {
if(!usedExercises.has(ex.name) && !usedMuscles.has(ex.muscle)){
workout.push(ex);
usedExercises.add(ex.name);
usedMuscles.add(ex.muscle);
}
});

displayWorkout(workout, goal);
}

// ================= DISPLAY WORKOUT =================
function displayWorkout(workout, goal){
const display = document.getElementById("workoutDisplay");
display.innerHTML = "";

const settings = goals[goal];

workout.slice(0,6).forEach(ex=>{
const div = document.createElement("div");
div.innerHTML = `
<strong>${ex.name}</strong> (${ex.muscle})
<br>Reps: ${settings.reps}
<br>Enter 1RM: <input type="number" class="oneRM">
<br>Recommended Weight: <span class="weightRange">--</span>
<hr>
`;
display.appendChild(div);
});

calculateMacros();
}

// ================= CALCULATE MACROS =================
function calculateMacros(){
const profile = loadProfile();
if(!profile) return;

const settings = goals[profile.goal];

const protein = profile.weight * settings.protein;
const carbs = profile.weight * settings.carbs;
const fat = profile.weight * settings.fat;

const calories = (protein*4) + (carbs*4) + (fat*9);

const display = document.getElementById("workoutDisplay");
const macroDiv = document.createElement("div");
macroDiv.innerHTML = `
<h3>Daily Macros</h3>
Protein: ${protein}g<br>
Carbs: ${carbs}g<br>
Fat: ${fat}g<br>
Calories: ${calories}
`;
display.appendChild(macroDiv);
}

// ================= SAVE WORKOUT =================
function saveWorkout(){
const workoutText = document.getElementById("workoutDisplay").innerHTML;
localStorage.setItem("savedWorkout", workoutText);
alert("Workout Saved!");
}

// ================= CLEAR WORKOUT =================
function clearWorkout(){
document.getElementById("workoutDisplay").innerHTML = "";
localStorage.removeItem("savedWorkout");
}

// ================= WEEKLY SUMMARY =================
function weeklySummary(){
const summaryDiv = document.getElementById("weeklySummary");
const profile = loadProfile();
if(!profile){
summaryDiv.innerHTML = "No data available.";
return;
}

summaryDiv.innerHTML = `
Training Days: ${profile.days}<br>
Goal: ${profile.goal}<br>
(Weekly breakdown logic can be expanded further.)
`;
}

// ================= BUTTON EVENTS =================
document.getElementById("generateBtn").addEventListener("click", generateWorkout);
document.getElementById("saveBtn").addEventListener("click", saveWorkout);
document.getElementById("clearBtn").addEventListener("click", clearWorkout);
document.getElementById("summaryBtn").addEventListener("click", weeklySummary);