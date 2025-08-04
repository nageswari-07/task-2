
const branchYearEvents = {
  CSE: {
    "1": ["Intro to Programming", "HTML & CSS Basics", "Logic Building"],
    "2": ["Data Structures", "Python Workshop", "Mini Project Fair"],
    "3": ["AI Workshop", "Hackathon", "Web Dev Bootcamp"],
    "4": ["Capstone Guidance", "Resume Building", "Advanced ML"]
  },
  ECE: {
    "1": ["Circuit Basics", "Soldering Lab", "Tech Quiz"],
    "2": ["Digital Logic Design", "Microprocessors", "IoT Beginner Kit"],
    "3": ["IoT Challenge", "Signal Processing", "Embedded Systems"],
    "4": ["Final Year Project Expo", "VLSI Talk", "Research Paper Writing"]
  },
  EEE: {
    "1": ["Basic Electricals", "Hands-on Wiring", "Switch Puzzle"],
    "2": ["Electric Circuits", "Power Systems", "Lab Challenge"],
    "3": ["Smart Grid Design", "Power Quiz", "Renewable Energy Talk"],
    "4": ["Industrial Visit", "Placement Training", "IEEE Paper Hackathon"]
  },
  MECH: {
    "1": ["Intro to Mechanics", "Tool Kit Training", "Auto Quiz"],
    "2": ["Thermodynamics", "CAD Workshop", "Lathe Lab Fun"],
    "3": ["CAD Design", "Robotics Demo", "Thermal Engineering Quiz"],
    "4": ["Project Showcase", "Startup Ideas", "Design Thinking"]
  },
  CIVIL: {
    "1": ["Survey Tools Intro", "Basic Architecture", "Soil Test Demo"],
    "2": ["AutoCAD Basics", "Material Study", "Bridge Models"],
    "3": ["Bridge Building", "Site Planning", "Project Management"],
    "4": ["Estimation Workshop", "Green Construction", "Internship Talk"]
  },
  METALLURGY: {
    "1": ["Basic Materials", "Lab Tour", "Alloy Quiz"],
    "2": ["Heat Treatment", "Properties of Metals", "Fun with Crystals"],
    "3": ["Material Testing", "Metallurgy Quiz", "Steel Microstructures"],
    "4": ["Failure Analysis", "Research Insights", "Industry Readiness"]
  },
  IT: {
    "1": ["IT Fundamentals", "Typing Speed Challenge", "Code Debugging"],
    "2": ["JavaScript Lab", "API Basics", "Cyber Hygiene"],
    "3": ["App Dev", "Cybersecurity Workshop", "Cloud Computing"],
    "4": ["Internship Drive", "Cloud DevOps", "Resume & GitHub"]
  }
};

const activitiesSection = document.getElementById('activities');
const branchSelect = document.getElementById('branch');
const yearSelect = document.getElementById('year');
const eventList = document.getElementById('eventList');
const signupForm = document.getElementById('signupForm');


branchSelect.addEventListener('change', updateActivities);
yearSelect.addEventListener('change', updateActivities);


window.addEventListener("DOMContentLoaded", updateActivities);


function updateActivities() {
  const branch = branchSelect.value;
  const year = yearSelect.value;
  activitiesSection.innerHTML = '';

  if (branchYearEvents[branch] && branchYearEvents[branch][year]) {
    branchYearEvents[branch][year].forEach(event => {
      const card = document.createElement('div');
      card.className = 'activity-card';
      card.innerHTML = `
        <h3>${event}</h3>
        <button onclick="addEvent('${event}', this)">Register</button>
      `;
      activitiesSection.appendChild(card);
    });
  } else if (branch && year) {
    activitiesSection.innerHTML = `<p style="text-align:center; font-weight:bold; color:#f44336;">No events found for selected branch & year.</p>`;
  }
}


function addEvent(eventName, btn) {
  const existing = Array.from(eventList.children).some(
    li => li.textContent.includes(eventName)
  );
  if (!existing) {
    const li = document.createElement('li');
    li.innerHTML = `${eventName} <button onclick="removeEvent(this)">Remove</button>`;
    eventList.appendChild(li);

    btn.disabled = true;
    btn.style.opacity = 0.5;
    btn.textContent = "Registered";
  }
}


function removeEvent(button) {
  const eventName = button.parentElement.textContent.replace("Remove", "").trim();
  button.parentElement.remove();

 
  const allButtons = document.querySelectorAll('.activity-card button');
  allButtons.forEach(btn => {
    if (btn.parentElement.querySelector("h3").textContent === eventName) {
      btn.disabled = false;
      btn.style.opacity = 1;
      btn.textContent = "Register";
    }
  });
}


signupForm.addEventListener('submit', function (e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const branch = branchSelect.value;
  const year = yearSelect.value;
  const selectedEvents = eventList.getElementsByTagName('li');
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name || !email || !branch || !year) {
    showMessage("Please fill in all fields.", "red");
    return;
  }

  if (!emailRegex.test(email)) {
    showMessage("Please enter a valid email address.", "red");
    return;
  }

  if (selectedEvents.length === 0) {
    showMessage("Please select at least one event.", "red");
    return;
  }

  showMessage("🎉 Successfully registered! Scroll down to manage your events.", "green");

  console.log({
    name,
    email,
    branch,
    year,
    events: Array.from(selectedEvents).map(li => li.textContent.replace("Remove", "").trim())
  });
});


function showMessage(message, color) {
  let existing = document.getElementById('formMessage');
  if (existing) existing.remove();

  const msg = document.createElement('p');
  msg.id = 'formMessage';
  msg.style.color = color;
  msg.style.fontWeight = "bold";
  msg.style.marginTop = "10px";
  msg.textContent = message;
  signupForm.appendChild(msg);
}
