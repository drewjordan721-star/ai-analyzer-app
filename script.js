const form = document.getElementById("workflowForm");
const loader = document.getElementById("loader");
const responseBox = document.getElementById("responseBox");

form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const text = document.getElementById("textInput").value;
    const imageFile = document.getElementById("imageInput").files[0];

    loader.style.display = "block";
    responseBox.innerHTML = "";

    const formData = new FormData();
    formData.append("text", text);

    if (imageFile) {
        formData.append("image", imageFile);
    }

    try {
        const response = await fetch("YOUR_N8N_WEBHOOK_URL", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        // If your workflow returns plain text:
        responseBox.innerHTML = data.output || JSON.stringify(data, null, 2);

    } catch (error) {
        responseBox.innerHTML = "Error connecting to workflow.";
        console.error(error);
    }

    loader.style.display = "none";
});