class Evaluate {
    static SignPattern = /^@/;
    static AllowedActions = new Set([
        "click",
        "focus",
        "blur",
        "submit",
        "change",
        "input",
        "select",
        "reset"
    ]);

    static Url() {
        const urlParams = new URLSearchParams(window.location.search);

        for (const [key, selector] of urlParams.entries()) {
            if (!Evaluate.SignPattern.test(key)) continue;

            const action = key.slice(1);
            if (!Evaluate.AllowedActions.has(action)) continue;

            let elements;
            try {
                elements = document.querySelectorAll(selector);
            } catch (error) {
                // Ignore malformed selectors supplied through the URL.
                continue;
            }

            for (const element of elements) {
                const method = element[action];
                if (typeof method === "function") {
                    method.call(element);
                }
            }
        }
    }
}
