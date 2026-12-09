/* 2. Representera en uppgift */
const appName: string = "Task Tracker";
const appVersion: string = "1.0.0";
let taskTitle: string = "Learn TypeScript";
let taskDescription: string = "Practice TypeScript fundamentals";
let priority: number = 3;
let estimatedMinutes: number = 60;
let spentMinutes: number = 20;
let isCompleted: boolean = false;
// Wednesday 2. Skapa en array med uppgifter
const tasks: string[] = ["Learn TypeScript"
,"Practice CSS",
"Learn Git",
"Update portfolio",
"Read documentation"]

console.log(`The tasks are: ${tasks}`)

// Wednesday 3. Lägg till en uppgift
let newTask: string = "Learn React"

if (!tasks.includes(newTask)) {
      tasks.push(newTask)
      console.log("New task is added")
} else {
      console.log("Task already exists!")
}

// Wednesday  4. Ta bort en uppgift

let taskToRemove: string = "Practice CSS";

const index = tasks.indexOf(taskToRemove);

if (index >= 0)
{
      tasks.splice(index, 1)
      console.log("Successfully removed task!")
} else { console.log("Task not found!!!")}

// Wednesday 5. Sök efter en uppgift
let searchTask = "Learn Git";

if (taskDescription.includes(searchTask))
{
      console.log("Task found!")
} else {
      console.log("Task not found!")
}

// Wednesday 6. Presentera alla uppgifter
// Wednesday 7. Hantera en tom uppgiftslista
if (tasks.length === 0)
{
      console.log("No tasks available.")
} else {
console.log("================================")
console.log("          TASK TRACKER")
console.log("================================")
for (let index = 0; index<tasks.length; index++)
{
      console.log(`1. ${tasks[index]}`)
}
console.log(`--------------------------------
Total tasks: ${tasks.length}
================================`)
}

//  Wednesday 8. Skapa en kopia av uppgiftslistan
const backupTasks = [...tasks]
console.log(`Original tasks: ${tasks}`)

backupTasks.push("Learn Python")
console.log(`Original tasks: ${backupTasks}`)


/* 3. Beräkna tidsåtgång */
let remainingTime: number | null = null;
remainingTime =  estimatedMinutes - spentMinutes;
let remainingTimePercent: number | null = null;
remainingTimePercent = (spentMinutes/estimatedMinutes)*100;

/* 4. Hantera uppgiftens prioritet */
let priorityLabel: string|null = null;
switch (priority) {
      case 1:
            priorityLabel = "Low";
            break;

      case 2:
            priorityLabel = "Medium";
            break;

      case 3:
            priorityLabel = "High";
            break;

      default:
            console.log("Unknown")
}

/* 5. Hantera uppgiftens status */
if(isCompleted)
      {"Completed"}
else 
      {"Not completed"}

const status = isCompleted? "Completed":"Not completed";

/* 6. Hantera saknad information */
const displayTitle = taskTitle || "Untitled task"
const displayDescription = taskDescription || "No description provided"

/* 7. Hantera återstående tid */
let overtime = 0;
if (remainingTime < 0) {
      overtime = -remainingTime;
      remainingTime = 0;
}

/* 8. Presentera uppgiften */
console.log("================================")
console.log(`     ${appName} - Veersion ${appVersion}`)
console.log("================================")
console.log(`

      Title: ${displayTitle}
      Description: ${displayDescription}

      Priority: ${priorityLabel}
      Status: ${status}

      `)
console.log(`--------------------------------
      Time information
--------------------------------`)
console.log(`
      Estimated time: ${estimatedMinutes}
      Spent time: ${spentMinutes}
      Remaining time: ${remainingTime}
      Exceeded time: ${overtime}
      Time used: ${remainingTimePercent}%
      `)

console.log("================================")

/* 9. Skapa varningsmeddelanden */
if (priority === 3 && !isCompleted)  {
      console.log("Warning: This task has high priority!")
}

if (spentMinutes > estimatedMinutes) {
      console.log("Warning: Estimated time exceeded!")
} else if (spentMinutes === estimatedMinutes && !isCompleted) {
      console.log("Warning: No estimated time remaining!")
}

if (isCompleted) {
      console.log("Great job! This task is completed.")
}