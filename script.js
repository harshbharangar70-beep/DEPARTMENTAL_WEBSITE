/* =========================
   MOBILE NAVIGATION
========================= */
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("show");
    });
}

/* =========================
   FACULTY SEARCH AND FILTER
========================= */
const facultySearch = document.getElementById("facultySearch");
const specializationFilter = document.getElementById("specializationFilter");
const facultyCards = document.querySelectorAll(".faculty-card");

function filterFaculty() {
    if (!facultySearch || !specializationFilter) return;

    const searchText = facultySearch.value.toLowerCase();
    const specialization = specializationFilter.value;

    facultyCards.forEach(card => {
        const text = card.textContent.toLowerCase();
        const category = card.dataset.specialization;

        const matchesSearch = text.includes(searchText);
        const matchesCategory =
            specialization === "All" || category === specialization;

        card.style.display =
            matchesSearch && matchesCategory ? "" : "none";
    });
}

if (facultySearch) {
    facultySearch.addEventListener("input", filterFaculty);
}

if (specializationFilter) {
    specializationFilter.addEventListener("change", filterFaculty);
}

/* =========================
   COURSE TABS
========================= */
const tabButtons = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".tab-content");

tabButtons.forEach(button => {
    button.addEventListener("click", () => {
        tabButtons.forEach(btn => btn.classList.remove("active"));
        tabContents.forEach(content => content.classList.remove("active"));

        button.classList.add("active");

        const target = button.dataset.tab;
        const content = document.getElementById(target);

        if (content) {
            content.classList.add("active");
        }
    });
});

/* =========================
   NOTICE FILTER
========================= */
const noticeFilterButtons = document.querySelectorAll(".notice-filter");
const notices = document.querySelectorAll(".notice");

noticeFilterButtons.forEach(button => {
    button.addEventListener("click", () => {
        noticeFilterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const filter = button.dataset.filter;

        notices.forEach(notice => {
            const category = notice.dataset.category;

            notice.style.display =
                filter === "all" || filter === category ? "" : "none";
        });
    });
});

/* =========================
   CONTACT FORM VALIDATION
========================= */
const contactForm = document.getElementById("contactForm");
const successMessage = document.getElementById("successMessage");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const fields = contactForm.querySelectorAll(
            "input, select, textarea"
        );

        let valid = true;

        fields.forEach(field => {
            if (!field.value.trim()) {
                valid = false;
            }
        });

        const email = document.getElementById("email");
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email.value.trim())) {
            valid = false;
            email.setCustomValidity("Please enter a valid email address.");
            email.reportValidity();
        } else {
            email.setCustomValidity("");
        }

        if (!valid) {
            if (emailPattern.test(email.value.trim())) {
                alert("Please fill in all fields.");
            }
            return;
        }

        if (successMessage) {
            successMessage.style.display = "block";
            successMessage.textContent =
                "Your inquiry has been validated successfully!";
        }

        contactForm.reset();
    });
}
