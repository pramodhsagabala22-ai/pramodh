
const events = [
    {
        name: "Technical Hackathon",
        date: "December 10, 2026",
        venue: "Computer Science Block",
        description: "Show your coding skills and build innovative projects.",
        image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600"
    },
    {
        name: "Cultural Fest",
        date: "December 15, 2026",
        venue: "College Auditorium",
        description: "Enjoy music, dance and cultural performances.",
        image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600"
    },
    {
        name: "Sports Meet",
        date: "December 20, 2026",
        venue: "College Ground",
        description: "Participate in exciting sports competitions.",
        image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600"
    }
];

const eventContainer = document.getElementById("eventContainer");
const eventSelect = document.getElementById("eventName");

// Display events
events.forEach((event, index) => {
    const card = document.createElement("div");
    card.className = "event-card";

    card.innerHTML = `
        <img src="${event.image}" alt="${event.name}">
        <div class="event-info">
            <h3>${event.name}</h3>
            <p>📅 ${event.date}</p>
            <p>📍 ${event.venue}</p>
            <p>${event.description}</p>
            <button onclick="selectEvent(${index})">
                Register Now
            </button>
        </div>
    `;

    eventContainer.appendChild(card);

    const option = document.createElement("option");
    option.value = event.name;
    option.textContent = event.name;
    eventSelect.appendChild(option);
});

// Select event
function selectEvent(index) {
    eventSelect.value = events[index].name;
    document.getElementById("register").scrollIntoView({
        behavior: "smooth"
    });
}

// Registration form (temporary frontend test)
document.getElementById("registrationForm")
.addEventListener("submit", function(event) {
    event.preventDefault();

    const student = {
        name: document.getElementById("name").value,
        rollNumber: document.getElementById("rollNumber").value,
        email: document.getElementById("email").value,
        department: document.getElementById("department").value,
        eventName: eventSelect.value
    };

    console.log("Registration details:", student);

    document.getElementById("message").textContent =
        "Form tested successfully! Backend registration is coming next.";

    this.reset();
});
