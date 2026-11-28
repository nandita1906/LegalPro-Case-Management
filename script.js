
document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("caseForm");
    const panels = [...document.querySelectorAll(".form-panel")];
    const steps = [...document.querySelectorAll(".step")];

    let currentStep = 1;
    let toastTimer;

    const $ = (id) => document.getElementById(id);

    // -------------------------
    // DATE SETUP
    // -------------------------

    const today = new Date();
    const localDate = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
    ].join("-");

    const dateInput = $("allocatedOn");
    if (dateInput) dateInput.value = localDate;

    $("registrationDate").textContent = today.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });

    // -------------------------
    // TOAST
    // -------------------------

    function showToast(message, title = "Success") {
        $("toastTitle").textContent = title;
        $("toastMessage").textContent = message;
        $("toast").classList.add("show");

        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            $("toast").classList.remove("show");
        }, 3500);
    }

    $("closeToast").addEventListener("click", () => {
        $("toast").classList.remove("show");
    });

    // -------------------------
    // STEP NAVIGATION
    // -------------------------

    function showStep(step) {
        currentStep = step;

        panels.forEach(panel => {
            panel.classList.toggle(
                "active",
                Number(panel.dataset.panel) === step
            );
        });

        steps.forEach(button => {
            const number = Number(button.dataset.step);

            button.classList.toggle("active", number === step);
            button.classList.toggle("completed", number < step);

            const numberBox = button.querySelector(".step-number");

            if (number < step) {
                numberBox.innerHTML = '<i class="fa-solid fa-check"></i>';
            } else {
                numberBox.textContent = String(number).padStart(2, "0");
            }
        });

        $("stepCounter").innerHTML =
            String(step).padStart(2, "0") + " <span>/ 03</span>";

        updateProgress();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }

    function validateCurrentStep() {
        const panel = document.querySelector(
            `.form-panel[data-panel="${currentStep}"]`
        );

        const requiredFields = panel.querySelectorAll(
            "input[required], select[required], textarea[required]"
        );

        for (const field of requiredFields) {
            if (!field.checkValidity()) {
                field.reportValidity();
                field.focus();
                return false;
            }
        }

        return true;
    }

    document.querySelectorAll(".next-step").forEach(button => {
        button.addEventListener("click", () => {
            if (!validateCurrentStep()) return;

            if (currentStep < 3) {
                showStep(currentStep + 1);
                showToast("Section completed successfully.");
            }
        });
    });

    document.querySelectorAll(".previous-step").forEach(button => {
        button.addEventListener("click", () => {
            if (currentStep > 1) {
                showStep(currentStep - 1);
            }
        });
    });

    steps.forEach(button => {
        button.addEventListener("click", () => {
            const target = Number(button.dataset.step);

            if (target <= currentStep) {
                showStep(target);
            } else if (target === currentStep + 1) {
                if (validateCurrentStep()) showStep(target);
            } else {
                showToast("Please complete the previous step first.", "Complete previous step");
            }
        });
    });

    // -------------------------
    // CASE SUBTYPE
    // -------------------------

    const subtypeOptions = {
        Civil: ["Property Dispute", "Recovery Suit", "Injunction", "Contract Dispute"],
        Criminal: ["Bail", "Criminal Appeal", "FIR", "Trial"],
        Consumer: ["Deficiency of Service", "Product Dispute", "Insurance Claim"],
        Corporate: ["Company Dispute", "Arbitration", "Commercial Suit"],
        Labour: ["Employment Dispute", "Wage Claim", "Termination"],
        Other: ["General Matter", "Other"]
    };

    $("caseType").addEventListener("change", function () {
        const subtype = $("caseSubType");
        const options = subtypeOptions[this.value] || [];

        subtype.innerHTML = "";

        if (!this.value) {
            subtype.disabled = true;
            subtype.add(new Option("First select case type", ""));
        } else {
            subtype.disabled = false;
            subtype.add(new Option("Select case subtype", ""));

            options.forEach(option => {
                subtype.add(new Option(option, option));
            });
        }

        updateSnapshot();
        updateProgress();
    });

    // -------------------------
    // RADIO CARD SELECTION
    // -------------------------

    document.querySelectorAll(".choice-group").forEach(group => {
        group.querySelectorAll(".choice").forEach(choice => {
            choice.addEventListener("click", () => {
                group.querySelectorAll(".choice").forEach(item => {
                    item.classList.remove("selected");
                });

                choice.classList.add("selected");
                const radio = choice.querySelector("input");
                if (radio) radio.checked = true;
            });
        });
    });

    // -------------------------
    // BILL CALCULATION
    // -------------------------

    function money(amount) {
        return "₹" + Number(amount || 0).toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    }

    function calculateBill() {
        let initial = 0;
        let balance = 0;
        let total = 0;

        document.querySelectorAll(".charge-amount").forEach(input => {
            let value = Math.max(0, Number(input.value) || 0);

            if (input.dataset.type === "initial") initial += value;
            else if (input.dataset.type === "balance") balance += value;

            total += value;
        });

        $("initialTotal").textContent = money(initial);
        $("balanceTotal").textContent = money(balance);
        $("grandTotal").textContent = money(total);
        $("snapshotBill").textContent = money(total);

        updateSnapshot();
        updateProgress();
    }

    $("chargeRows").addEventListener("input", event => {
        if (event.target.classList.contains("charge-amount")) {
            calculateBill();
        }
    });

    // -------------------------
    // ADD CUSTOM CHARGES
    // -------------------------

    $("addCharge").addEventListener("click", () => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>
                <input class="custom-charge-name"
                       type="text"
                       placeholder="Charge name"
                       required>
            </td>
            <td>
                <select class="custom-charge-type">
                    <option>Other</option>
                    <option>Professional</option>
                    <option>Official</option>
                    <option>Administrative</option>
                </select>
            </td>
            <td>
                <input class="charge-amount"
                       type="number"
                       min="0"
                       value="0"
                       data-type="other">
            </td>
            <td>
                <button type="button" class="delete-row" aria-label="Delete charge">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </td>
        `;

        $("chargeRows").appendChild(row);
        showToast("Custom charge row added.");
    });

    $("chargeRows").addEventListener("click", event => {
        const deleteButton = event.target.closest(".delete-row");

        if (deleteButton) {
            deleteButton.closest("tr").remove();
            calculateBill();
            showToast("Charge removed.");
        }
    });

    // -------------------------
    // LIVE SNAPSHOT
    // -------------------------

    function getField(name) {
        const field = form.elements.namedItem(name);
        return field ? field.value.trim() : "";
    }

    function updateSnapshot() {
        $("snapshotClient").textContent =
            getField("client") || "Not selected";

        $("snapshotType").textContent =
            getField("caseType") || "Not selected";

        $("snapshotAdvocate").textContent =
            getField("advocate") || "Not assigned";

        $("snapshotStage").textContent =
            getField("caseStage") || "Not selected";

        $("snapshotReference").textContent =
            getField("caseNumber")
                ? "CASE / " + getField("caseNumber") + " / 2026"
                : "Not assigned yet";
    }

    // -------------------------
    // COMPLETION PROGRESS
    // -------------------------

    function updateProgress() {
        const importantFields = [
            "client",
            "caseType",
            "caseNumber",
            "state",
            "court",
            "advocate"
        ];

        let completed = importantFields.filter(name => getField(name)).length;

        if (getField("caseManager")) completed++;
        if (getField("caseAmount")) completed++;
        if (getField("caseStage")) completed++;
        if (document.querySelector('input[name="caseToBe"]:checked')) completed++;
        if (document.querySelector('input[name="filingType"]:checked')) completed++;

        const percent = Math.round((completed / 11) * 100);

        $("completionPercent").textContent = percent + "%";
        $("progressBar").style.width = percent + "%";
    }

    form.addEventListener("input", () => {
        updateSnapshot();
        updateProgress();
    });

    form.addEventListener("change", () => {
        updateSnapshot();
        updateProgress();
    });

    // -------------------------
    // REVIEW MODAL
    // -------------------------

    function createReview() {
        const items = [
            ["Client", getField("client") || "Not selected"],
            ["Case Type", getField("caseType") || "Not selected"],
            ["Case Number", getField("caseNumber") || "Not entered"],
            ["Advocate", getField("advocate") || "Not assigned"],
            ["Case Strategy", form.elements.namedItem("caseToBe").value],
            ["Total Bill", $("grandTotal").textContent]
        ];

        $("reviewDetails").innerHTML = items.map(item => `
            <div>
                <span>${escapeHTML(item[0])}</span>
                <strong>${escapeHTML(item[1])}</strong>
            </div>
        `).join("");
    }

    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[character]);
    }

    form.addEventListener("submit", event => {
        event.preventDefault();

        if (!validateCurrentStep()) return;

        const emptyNames = [...document.querySelectorAll(".custom-charge-name")]
            .filter(input => !input.value.trim());

        if (emptyNames.length) {
            showToast("Please enter a name for every custom charge.", "Missing charge name");
            emptyNames[0].focus();
            return;
        }

        createReview();
        $("reviewModal").classList.add("show");
    });

    $("closeModal").addEventListener("click", () => {
        $("reviewModal").classList.remove("show");
    });

    $("editCase").addEventListener("click", () => {
        $("reviewModal").classList.remove("show");
        showStep(1);
    });

    $("confirmSave").addEventListener("click", () => {
        $("reviewModal").classList.remove("show");

        const reference = "CYBR-2026-" + Math.floor(1000 + Math.random() * 9000);

        $("snapshotReference").textContent = reference;

        showToast(
            "Demo registration completed. No database connection is configured.",
            "Case preview created"
        );
    });

    // -------------------------
    // RESET FORM
    // -------------------------

    function resetForm() {
        if (!confirm("Are you sure you want to reset all case details?")) return;

        form.reset();

        $("caseSubType").innerHTML =
            '<option value="">First select case type</option>';

        $("caseSubType").disabled = true;

        document.querySelectorAll(".choice-group").forEach(group => {
            const choices = group.querySelectorAll(".choice");

            choices.forEach(choice => choice.classList.remove("selected"));

            const first = group.querySelector(".choice");
            if (first) {
                first.classList.add("selected");
                first.querySelector("input").checked = true;
            }
        });

        $("chargeRows").innerHTML = `
            <tr>
                <td><strong>Advocate Fee</strong></td>
                <td><span class="charge-tag professional">Professional</span></td>
                <td><input class="charge-amount" type="number" min="0" value="0" data-type="other"></td>
                <td><span class="fixed-row"><i class="fa-solid fa-lock"></i></span></td>
            </tr>
            <tr>
                <td><strong>Initial Fee</strong></td>
                <td><span class="charge-tag primary-tag">Primary</span></td>
                <td><input class="charge-amount" type="number" min="0" value="0" data-type="initial"></td>
                <td><span class="fixed-row"><i class="fa-solid fa-lock"></i></span></td>
            </tr>
            <tr>
                <td><strong>Balance Fee</strong></td>
                <td><span class="charge-tag primary-tag">Primary</span></td>
                <td><input class="charge-amount" type="number" min="0" value="0" data-type="balance"></td>
                <td><span class="fixed-row"><i class="fa-solid fa-lock"></i></span></td>
            </tr>
            <tr>
                <td><strong>Court Fee</strong></td>
                <td><span class="charge-tag official">Official</span></td>
                <td><input class="charge-amount" type="number" min="0" value="0" data-type="other"></td>
                <td><span class="fixed-row"><i class="fa-solid fa-lock"></i></span></td>
            </tr>
            <tr>
                <td><strong>Clerical Fee</strong></td>
                <td><span class="charge-tag admin-tag">Administrative</span></td>
                <td><input class="charge-amount" type="number" min="0" value="0" data-type="other"></td>
                <td><span class="fixed-row"><i class="fa-solid fa-lock"></i></span></td>
            </tr>
            <tr>
                <td><strong>Miscellaneous Charges</strong></td>
                <td><span class="charge-tag other-tag">Other</span></td>
                <td><input class="charge-amount" type="number" min="0" value="0" data-type="other"></td>
                <td><span class="fixed-row"><i class="fa-solid fa-lock"></i></span></td>
            </tr>
        `;

        dateInput.value = localDate;

        $("reviewModal").classList.remove("show");

        showStep(1);
        calculateBill();
        updateSnapshot();
        updateProgress();

        showToast("All fields have been reset.");
    }

    $("resetTop").addEventListener("click", resetForm);

    // -------------------------
    // BACK BUTTON
    // -------------------------

    $("backBtn").addEventListener("click", () => {
        if (confirm("Leave this registration page? Unsaved changes may be lost.")) {
            showToast("You are viewing the registration demo.", "Navigation");
        }
    });

    // -------------------------
    // INITIALIZE
    // -------------------------

    calculateBill();
    updateSnapshot();
    updateProgress();
    showStep(1);

});
