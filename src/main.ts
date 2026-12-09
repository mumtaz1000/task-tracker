/* 2. Representera en uppgift */
const appName: string = "Task Tracker";
const appVersion: string = "1.0.0";
let taskTitle: string = "Learn TypeScript";
let taskDescription: string = "Practice TypeScript fundamentals";
let priority: number = 3;
let estimatedMinutes: number = 60;
let spentMinutes: number = 20;
let isCompleted: boolean = false;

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