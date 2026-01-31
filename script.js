// Starting

const topPerformerEl = document.getElementById("topPerformer");
const highRatingCountEl = document.getElementById("highRatingCount");
const teamPerformanceEl = document.getElementById("teamPerformance");

const employees = [
  { name: "Aman", tasks: [5, 6, 7], rating: 4.2 },
  { name: "Rita", tasks: [3, 4, 5], rating: 3.8 },
  { name: "Sohan", tasks: [8, 9, 10], rating: 4.9 },
  { name: "Neha", tasks: [2, 3, 4], rating: 3.5 },
];

function analyzeEmployees(employees) {
  let topPerformer = "";
  let maxTaskSum = 0;
  let highRatingCount = 0;
  let totalTaskSum = 0;

  for (const { name, tasks, rating } of employees) {
    const taskSum = tasks.reduce((a, b) => a + b, 0);
    totalTaskSum += taskSum;

    if (taskSum > maxTaskSum) {
      maxTaskSum = taskSum;
      topPerformer = name;
    }

    if (rating >= 4) {
      highRatingCount++;
    }
  }

  const avgTasks = totalTaskSum / employees.length;
  let teamPerformance = "";
  if (avgTasks >= 20) {
    teamPerformance = "Excellent";
  } else if (avgTasks >= 12) {
    teamPerformance = "Good";
  } else {
    teamPerformance = "Needs Improvement";
  }

  return { topPerformer, highRatingCount, teamPerformance };
}

const result = analyzeEmployees(employees);

topPerformerEl.textContent = result.topPerformer;
highRatingCountEl.textContent = result.highRatingCount;
teamPerformanceEl.textContent = result.teamPerformance;

// End
