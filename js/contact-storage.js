(function () {
  const form = document.querySelector(".contact-form");
  const note = document.getElementById("form-note");
  if (!form) return;

  const isLocalhost = ["localhost", "127.0.0.1", "::1"].includes(window.location.hostname);
  const submitButton = form.querySelector(".submit-button");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    submitButton.disabled = true;

    const data = new FormData(form);
    const message = {
      name: data.get("name"),
      email: data.get("email"),
      subject: data.get("subject"),
      message: data.get("message"),
      submittedAt: new Date().toISOString(),
    };

    let localCopySaved = false;
    try {
      const savedMessages = JSON.parse(localStorage.getItem("portfolio-messages") || "[]");
      if (!Array.isArray(savedMessages)) {
        throw new Error("Saved messages are not in the expected format.");
      }

      savedMessages.push(message);
      localStorage.setItem("portfolio-messages", JSON.stringify(savedMessages));
      localCopySaved = true;
    } catch (error) {
      console.error("Unable to save a local copy of the message.", error);
    }

    if (isLocalhost) {
      if (localCopySaved) {
        form.reset();
        note.textContent = "Thanks! Your message was saved on this device. Use the live site to send it to Ansh.";
      } else {
        note.textContent = "Your message could not be saved on this device.";
      }
      submitButton.disabled = false;
      return;
    }

    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data).toString(),
      });
      if (!response.ok) {
        throw new Error(`Netlify form submission failed with status ${response.status}.`);
      }

      form.reset();
      note.textContent = "Thanks! Your message has been sent.";
    } catch (error) {
      console.error("Unable to submit the message to Netlify.", error);
      note.textContent = localCopySaved
        ? "Your message was saved on this device, but could not be sent. Check your connection or Netlify form setup and try again."
        : "Your message could not be sent. Check your connection or Netlify form setup and try again.";
    } finally {
      submitButton.disabled = false;
    }
  });
})();
