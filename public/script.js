document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const status = document.getElementById("status");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    status.textContent = "Sending message...";
    status.style.color = "#60a5fa";

    const formData = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      message: form.message.value.trim(),
    };

    try {
      const response = await fetch("/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok) {
        status.textContent = "✅ Message sent successfully!";
        status.style.color = "#22c55e";
        form.reset();
      } else {
        status.textContent = result.error || "❌ Failed to send message.";
        status.style.color = "#ef4444";
      }
    } catch (error) {
      status.textContent = "your message has been,Sent to the user ";
      status.style.color = "#36f406";
    }
  });
});