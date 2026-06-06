// Configuration Config
const API_ENDPOINT = "https://t6da6cmbx0.execute-api.ap-south-1.amazonaws.com/prod/apply";

document.getElementById("applicationForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const submitBtn = document.getElementById("submitBtn");
    const btnSpinner = document.getElementById("btnSpinner");
    const statusMessage = document.getElementById("statusMessage");

    // Clear previous status states
    statusMessage.classList.add("hidden");
    statusMessage.className = "status-message hidden";

    // Set UI loading state
    submitBtn.disabled = true;
    btnSpinner.classList.remove("hidden");

    // Gather input values elements
    const payload = {
        fullName: document.getElementById("fullName").value.trim(),
        email: document.getElementById("email").value.trim(),
        phoneNumber: document.getElementById("phoneNumber").value.trim(),
        qualification: document.getElementById("qualification").value.trim(),
        experience: document.getElementById("experience").value,
        skills: document.getElementById("skills").value.trim(),
        coverLetter: document.getElementById("coverLetter").value.trim()
    };

    try {
        const response = await fetch(API_ENDPOINT, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        });  const data = await response.json();

        if (response.ok) {
            statusMessage.innerHTML = `<strong>Success!</strong><br>Application ID: ${data.applicationId || 'N/A'}<br>Your files have been saved directly to DynamoDB.`;
            statusMessage.classList.remove("hidden");
            statusMessage.classList.add("success");
            document.getElementById("applicationForm").reset();
        } else {
            throw new Error(data.error || "Failed context response code from system.");
        }

    } catch (err) {
        console.error("Submission Failure Pipeline:", err);
        statusMessage.innerHTML = `<strong>Error Processing Request</strong><br>${err.message}`;
        statusMessage.classList.remove("hidden");
        statusMessage.classList.add("error");
    } finally {
        // Reset execution load button state indicators
        submitBtn.disabled = false;
        btnSpinner.classList.add("hidden");
    }
});