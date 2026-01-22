document.getElementById("resolutionForm").addEventListener("submit", function (e) {
    e.preventDefault();   // stop page refresh

    const data = {
        name: document.getElementById("name").value,
        resolution: document.getElementById("resolution").value,
        deadline: document.getElementById("deadline").value,
        status_of_lastyear: document.getElementById("status").value,
        lastyear_acheivements: document.getElementById("achievements").value
    };

    fetch("http://127.0.0.1:8000/Resolutions/", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    })
        .then(async (response) => {
            const text = await response.text();   // 👈 read raw response
            try {
                const json = JSON.parse(text);
                console.log(json);
            } catch (err) {
                console.error("Not JSON:", text);
            }
        })
        .catch(err => console.error(err));

});

function loadResolutions() {
    fetch("http://127.0.0.1:8000/showResolutions")
        .then(response => response.json())
        .then(result => {
            const container = document.getElementById("resolutionsContainer");
            container.innerHTML = ""; // clear old data

            result.data.forEach(item => {
                const card = document.createElement("div");
                card.className = "resolution-card";

                card.innerHTML = `
                    <h3>${item.person_name}</h3>
                    <div class="resolution">${item.resolution}</div>

                    <p><strong>Deadline:</strong> ${item.Deadline_in_mnths} months</p>
                    <p><strong>Last Year Status:</strong> ${item.lastYearResolutionSatus}</p>
                    <p><strong>Achievements:</strong> ${item.lastYearAchievements}</p>

                    <span class="badge">ID: ${item.id}</span>
                `;

                container.appendChild(card);
            });
        })
        .catch(error => console.error("Error loading resolutions:", error));
}

// Load cards on page load
window.onload = loadResolutions;
