import WorkoutItem from './workout-item.js';

// 1. APPLICATION STATE
let workouts = [];

const savedData = localStorage.getItem('myWorkouts');
if (savedData) {
    const parsedData = JSON.parse(savedData);//von String --> objekt(Array)
    workouts = parsedData.map(item => new WorkoutItem(item.name, item.weight, item.reps, item.completed));
} else {
    workouts = [
        new WorkoutItem('Kniebeugen', 40, 12, false),
        new WorkoutItem('Bankdrücken', 50, 10, false)
    ];
}



// 2. STATE ACCESSORS/MUTATORS FN'S
function saveStateToLocalStorage() {
    localStorage.setItem('myWorkouts', JSON.stringify(workouts));
}

function deleteWorkoutItem(workout) {
    const idx = workouts.indexOf(workout);
    if (idx !== -1) {
        workouts.splice(idx, 1);//(von Index, wie viele Elemente löschen)
        saveStateToLocalStorage(); //speichern
    }
}

function addNewWorkoutToState(name) {
    workouts.push(new WorkoutItem(name));
    saveStateToLocalStorage(); //speichern
}

// 3. DOM Node Refs

const workoutInput = document.getElementById("workout-input");
const addBtn = document.getElementById("workout-add");
const workoutList = document.getElementById("workout-list");
const workoutListDone = document.getElementById("workout-list-done");



// 4. DOM Node Creation Fn's

function createWorkoutElement(workout) {
    const element = document.createElement("li");
    element.className = 'todo-item'; //CSS
    if (workout.completed) {
        element.classList.add('is-complete');
    }

    // Checkbox für "Erledigt"
    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.className = "todo-toggle";
    cb.checked = workout.completed;
    cb.addEventListener("change", () => onWorkoutStatusChanged(workout));

    // Text-Anzeige für Name, Gewicht und Wiederholungen
    const textSpan = document.createElement("span");
    textSpan.className = "todo-text";
    textSpan.textContent = `${workout.name} - ${workout.weight}kg (x${workout.reps})`;

    // Button: Gewicht runter (-2.5kg)
    const minusBtn = document.createElement("button");
    minusBtn.textContent = "-";
    minusBtn.className = "todo-delete"; // Nutzen das CSS für kleine Buttons
    minusBtn.style.backgroundColor = "rgba(110, 138, 166, 0.1)";
    minusBtn.style.color = "var(--text)";
    minusBtn.style.marginRight = "4px";
    // Wenn Gewicht 0 --> Button deaktiviert
    if (workout.weight <= 0) {
        minusBtn.disabled = true;
    }
    minusBtn.addEventListener("click", () => onDecreaseWeightPressed(workout));

    // Button: Gewicht hoch (+2.5kg)
    const plusBtn = document.createElement("button");
    plusBtn.textContent = "+";
    plusBtn.className = "todo-delete";
    plusBtn.style.backgroundColor = "rgba(110, 138, 166, 0.1)";
    plusBtn.style.color = "var(--text)";
    plusBtn.style.marginRight = "10px";
    plusBtn.addEventListener("click", () => onIncreaseWeightPressed(workout));

    // Lösch-Button
    const delBtn = document.createElement("button");
    delBtn.textContent = "Löschen";
    delBtn.className = "todo-delete";
    delBtn.addEventListener("click", () => onWorkoutDelete(workout));


    element.append(cb, textSpan, minusBtn, plusBtn, delBtn);

    return element;
}


// 5. RENDER FN
function render() {
    workoutList.innerHTML = "";
    workoutListDone.innerHTML = "";

    for (let workoutItem of workouts) {
        const workoutElement = createWorkoutElement(workoutItem);

        if (!workoutItem.completed) {
            workoutList.append(workoutElement);
        } else {
            workoutListDone.append(workoutElement);
        }
    }
}


// 6. EVENT HANDLERS
function onAddButtonPressed() {
    const text = workoutInput.value.trim();
    if (!text) return;

    addNewWorkoutToState(text);
    workoutInput.value = "";
    render();
}

function onWorkoutStatusChanged(workout) {
    workout.toggleCompleted();
    saveStateToLocalStorage();
    render();
}

function onIncreaseWeightPressed(workout) {
    workout.increaseWeight();
    saveStateToLocalStorage();
    render();
}

function onDecreaseWeightPressed(workout) {
    workout.decreaseWeight();
    saveStateToLocalStorage();
    render();
}

// confirm delete?
function onWorkoutDelete(workout) {
    const confirmDelete = confirm(`Möchtest du die Übung "${workout.name}" wirklich löschen?`);
    if (confirmDelete) {
        deleteWorkoutItem(workout);
        render();
    }
}


// 7. INIT BINDINGS
addBtn.addEventListener("click", () => onAddButtonPressed());

//Hinzufügen mit Enter-Taste
workoutInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        onAddButtonPressed();
    }
});

// 8. INITIAL RENDER
render();