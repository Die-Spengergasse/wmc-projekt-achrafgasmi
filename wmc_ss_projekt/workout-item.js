export default class WorkoutItem {
    constructor(name, weight = 10, reps = 10, completed = false) {
        this.name = name;
        this.weight = weight;
        this.reps = reps;
        this.completed = completed;
    }

    toggleCompleted() {
        this.completed = !this.completed;
    }


    increaseWeight() {
        this.weight += 2.5;
    }

    decreaseWeight() {
        if (this.weight >= 2.5) {
            this.weight -= 2.5;
        }
    }
}