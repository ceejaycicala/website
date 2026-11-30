document.addEventListener("DOMContentLoaded", () => {
    // Footer Year
    const yearEl = document.getElementById("year");
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // Local Clock
    updateClock();
    setInterval(updateClock, 1000);

    // Change Page Title After Leaving
    const originalTitle = document.title;
    let titleTimeout;

    document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
            titleTimeout = setTimeout(() => {
                document.title = "Ceejay Cicala | 👋";
            }, 10000);
        } else {
            clearTimeout(titleTimeout);
            document.title = originalTitle;
        }
    });
});

document.addEventListener("keydown", (e) => {
    const activeEl = document.activeElement;
    const isTyping = activeEl && (
        activeEl.tagName === "INPUT" ||
        activeEl.tagName === "TEXTAREA" ||
        activeEl.isContentEditable
    );

    if (isTyping || e.metaKey || e.ctrlKey || e.altKey) return;

    if (e.key.toLowerCase() === "c") {
        e.preventDefault();
        copyEmail();
    }

    if (e.key.toLowerCase() === "h") {
        e.preventDefault();
        window.location.href = "/";
    }
});

async function copyEmail(buttonEl) {
	try {
		await navigator.clipboard.writeText("him@ceejaycicala.com");

		const toast = document.getElementById("toast");

		if (toast) toast.classList.add("show");
		if (buttonEl) buttonEl.classList.add("is-copied");

		setTimeout(() => {
			if (toast) toast.classList.remove("show");
			if (buttonEl) buttonEl.classList.remove("is-copied");
		}, 1500);

	} catch (error) {
		console.error("Failed to copy email:", error);
	}
}

// function updateClock() {
//     const clockElement = document.getElementById("local-clock");
//     if (!clockElement) return;

//     const now = new Date();

//     const timeString = now.toLocaleTimeString("en-AU", {
//         timeZone: "Australia/Melbourne",
//         hour: "numeric",
//         minute: "2-digit",
//         second: "2-digit",
//         hour12: true
//     });

//     clockElement.textContent = timeString;

//     const options = {
//         timeZone: "Australia/Melbourne",
//         hour: "2-digit",
//         minute: "2-digit",
//         second: "2-digit",
//         hour12: false
//     };

//     const melbourneTimeStr = now.toLocaleTimeString("en-AU", options);
//     clockElement.setAttribute("datetime", melbourneTimeStr);
// }

function updateClock() {
    const clockElement = document.getElementById("local-clock");
    if (!clockElement) return;

    const now = new Date();

    const options = {
        timeZone: "Australia/Melbourne",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
    };

    const melbourneTimeStr = now.toLocaleTimeString("en-AU", options);

    clockElement.textContent = melbourneTimeStr;
    clockElement.setAttribute("datetime", melbourneTimeStr);
}