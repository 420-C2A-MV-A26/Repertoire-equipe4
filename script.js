document.querySelectorAll(".needs-validation").forEach((form) => {
    const alert = form.querySelector(".form-alert");
    const fields = [...form.querySelectorAll(".form-field")];

    const validateField = (field) => {
        const controls = [...field.querySelectorAll("input, textarea")];
        const radioGroup = controls.some((control) => control.type === "radio");
        const isValid = radioGroup
            ? controls.some((control) => control.checked)
            : controls.every((control) => control.checkValidity());

        field.classList.toggle("has-error", !isValid);
        controls.forEach((control) => {
            if (control.type !== "radio") {
                control.setAttribute("aria-invalid", String(!isValid));
            }
        });
        return isValid;
    };

    form.addEventListener("submit", (event) => {
        const isValid = fields.map(validateField).every(Boolean);
        if (!isValid) {
            event.preventDefault();
            if (alert) alert.hidden = false;
            form.querySelector('[aria-invalid="true"], .has-error input')?.focus();
        } else {
            event.preventDefault();
            window.location.assign(form.action);
        }
    });

    form.addEventListener("input", (event) => {
        const field = event.target.closest(".form-field");
        if (field?.classList.contains("has-error") && validateField(field)) {
            if (alert && !form.querySelector(".has-error")) alert.hidden = true;
        }
    });

    form.addEventListener("change", (event) => {
        const field = event.target.closest(".form-field");
        if (field?.classList.contains("has-error") && validateField(field)) {
            if (alert && !form.querySelector(".has-error")) alert.hidden = true;
        }
    });

    const selectedService = new URLSearchParams(window.location.search).get("service");
    if (form.classList.contains("booking-form") && selectedService) {
        const serviceValue = selectedService === "affiche" ? "Création d'affiches" : "Montage vidéo";
        const option = form.querySelector(`input[name="service"][value="${serviceValue}"]`);
        if (option) option.checked = true;
    }
});