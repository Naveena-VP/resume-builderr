// Fields mapped to their live preview targets
const FIELDS = [
    { input: "name", preview: "previewName", fallback: "Your Name" },
    { input: "email", preview: "previewEmail", fallback: "email@example.com" },
    { input: "phone", preview: "previewPhone", fallback: "Phone" },
    { input: "location", preview: "previewLocation", fallback: "Location" },
    { input: "objective", preview: "previewObjective", fallback: "Your career objective will appear here." },
    { input: "education", preview: "previewEducation", fallback: "Your education details will appear here." },
    { input: "skills", preview: "previewSkills", fallback: "Your skills will appear here." },
    { input: "projects", preview: "previewProjects", fallback: "Your project details will appear here." },
    { input: "experience", preview: "previewExperience", fallback: "Your experience details will appear here." },
];

// Quick-add skill suggestions, grouped by category
const SKILL_SUGGESTIONS = {
    "DevOps & Cloud": [
        "Docker", "Kubernetes", "Jenkins", "Git", "GitHub Actions",
        "CI/CD", "Terraform", "Ansible", "AWS", "Azure",
        "GCP", "Linux", "Nginx", "Prometheus", "Grafana"
    ],
    "Programming": [
        "Java", "Python", "JavaScript", "TypeScript", "C++", "Go", "SQL"
    ],
    "Web": [
        "HTML", "CSS", "React", "Node.js", "REST APIs"
    ],
};

function addSkill(skill) {
    const skillsField = document.getElementById("skills");
    const current = skillsField.value
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

    if (current.some((s) => s.toLowerCase() === skill.toLowerCase())) return;

    current.push(skill);
    skillsField.value = current.join(", ");
    renderPreview();
}

function renderChipCategories() {
    const container = document.getElementById("chipCategories");
    if (!container) return;

    container.innerHTML = "";

    Object.entries(SKILL_SUGGESTIONS).forEach(([category, skills]) => {
        const wrap = document.createElement("div");

        const label = document.createElement("p");
        label.className = "chip-category-label";
        label.textContent = category;
        wrap.appendChild(label);

        const row = document.createElement("div");
        row.className = "chip-row";

        skills.forEach((skill) => {
            const chip = document.createElement("button");
            chip.type = "button";
            chip.className = "chip";
            chip.textContent = skill;
            chip.addEventListener("click", () => addSkill(skill));
            row.appendChild(chip);
        });

        wrap.appendChild(row);
        container.appendChild(wrap);
    });
}

function renderPreview() {
    FIELDS.forEach(({ input, preview, fallback }) => {
        const value = document.getElementById(input).value.trim();
        document.getElementById(preview).textContent = value || fallback;
    });
}

function clearForm() {
    FIELDS.forEach(({ input }) => {
        document.getElementById(input).value = "";
    });
    renderPreview();
    document.getElementById("name").focus();
}

function downloadResume() {
    const resume = document.getElementById("resume");
    const btn = document.getElementById("downloadBtn");
    const nameValue = document.getElementById("name").value.trim();
    const fileName = (nameValue ? nameValue.replace(/\s+/g, "_") : "resume") + ".pdf";

    btn.classList.add("stamping");
    btn.disabled = true;

    const opt = {
        margin: 0,
        filename: fileName,
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, backgroundColor: "#ffffff" },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
    };

    html2pdf()
        .set(opt)
        .from(resume)
        .save()
        .then(() => {
            btn.classList.remove("stamping");
            btn.disabled = false;
        })
        .catch(() => {
            btn.classList.remove("stamping");
            btn.disabled = false;
            alert("Something went wrong generating the PDF — please try again.");
        });
}

document.addEventListener("DOMContentLoaded", () => {
    FIELDS.forEach(({ input }) => {
        document.getElementById(input).addEventListener("input", renderPreview);
    });

    document.getElementById("clearBtn").addEventListener("click", clearForm);
    document.getElementById("downloadBtn").addEventListener("click", downloadResume);

    renderChipCategories();
    renderPreview();
});
