// 1. DATA SOURCE: Liiska shaqooyinka (Arrays & Objects)
const jobs = [
    { id: 1, title: "Web Developer", company: "SomTech", loc: "Remote", pay: "$600" },
    { id: 2, title: "UI/UX Designer", company: "Creative Co", loc: "Mogadishu", pay: "$450" },
    { id: 3, title: "Content Creator", company: "Global Ads", loc: "Hargeisa", pay: "$300" },
    { id: 4, title: "Data Analyst", company: "DataWise", loc: "Remote", pay: "$700" },
    { id: 5, title: "Shaqo-hirkad", company: "Cunto Karin", loc: "Waberi", pay: "$900" }
];

// 2. DOM MANIPULATION: Soo bandhigista shaqooyinka
function renderJobs(data) {
    const jobList = document.getElementById('job-list');
    if (!jobList) return; 

    jobList.innerHTML = ""; 

    data.forEach(job => {
        const card = document.createElement('div');
        card.className = 'job-card';
        card.innerHTML = `
            <h3>${job.title}</h3>
            <p><strong>Company:</strong> ${job.company}</p>
            <p><strong>Location:</strong> ${job.loc} | <strong>Salary:</strong> ${job.pay}</p>
            <button class="btn" onclick="apply('${job.title}')">Apply Now</button>
        `;
        jobList.appendChild(card);
    });
}

// 3. EVENT HANDLING: Search Filter
const searchInput = document.getElementById('search-input');
if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const value = e.target.value.toLowerCase();
        const filtered = jobs.filter(j => j.title.toLowerCase().includes(value));
        renderJobs(filtered);
    });
}

// 4. VALIDATION & CLEAR INPUT: Shaqada Post-Job
function handleJobPost(event) {
    event.preventDefault(); 
    const title = document.getElementById('job-title');
    const salary = document.getElementById('job-salary');
    const feedback = document.getElementById('feedback');

    if (title.value.trim() === "" || salary.value.trim() === "") {
        feedback.textContent = "Error: Fadlan buuxi meelaha bannaan!";
        feedback.style.color = "red";
    } else {
        feedback.textContent = "Success: Shaqada si guul ah ayaa loo soo dhigay!";
        feedback.style.color = "green";
        title.value = "";
        salary.value = "";
    }
}

// 5. CONTACT FORM LOGIC (KANI WAA QAYBTII DHIBKA LAHAYD EE LA SAXAY)
function dirFariinta() {
    const emailInput = document.getElementById('contact-email');
    const messageInput = document.getElementById('contact-message');
    const feedbackArea = document.getElementById('contact-feedback');

    if (!emailInput || !messageInput || !feedbackArea) return;

    const emailValue = emailInput.value.trim();
    const messageValue = messageInput.value.trim();

    // SHARDI: Hubinta calaamadda @
    if (!emailValue.includes("@")) {
        feedbackArea.textContent = "Fadlan emailkaaga ku dar calaamadda @";
        feedbackArea.style.color = "red";
        return; // Jooji shaqada halkan
    }

    // SHARDI: Hubinta haddii fariintu bannaantahay
    if (messageValue === "") {
        feedbackArea.textContent = "Fadlan fariinta qor ka hor intaanad dirin!";
        feedbackArea.style.color = "red";
        return;
    }

    // Haddii wax walba sax yihiin
    feedbackArea.textContent = "Waad ku mahadsantahay! Fariintaada waa la diray.";
    feedbackArea.style.color = "green";
    
    // Nadiifi inputs-ka
    emailInput.value = ""; 
    messageInput.value = "";
}

// Alert-ka Application-ka
function apply(title) {
    alert("Waad ku mahadsantahay codsigaaga shaqada: " + title);
}

// Marka boggu wada loogamo
document.addEventListener('DOMContentLoaded', () => {
    renderJobs(jobs);
});