const jobs = [
  { role: "Frontend Developer", location: "Remote" },
  { role: "Backend Developer", location: "Bangalore" },
  { role: "Web Intern", location: "Remote" }
];

function showJobs(list) {
  const div = document.getElementById("jobs");
  div.innerHTML = "";
  list.forEach(job => {
    const card = document.createElement("div");
    card.className = "job";
    card.innerHTML = `<b>${job.role}</b><br>${job.location}`;
    div.appendChild(card);
  });
}

function filterJobs() {
  const text = document.getElementById("search").value.toLowerCase();
  showJobs(jobs.filter(j => j.role.toLowerCase().includes(text)));
}

showJobs(jobs);
