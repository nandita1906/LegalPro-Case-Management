
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("caseForm");
    const panels = [...document.querySelectorAll(".form-panel")];
    const steps = [...document.querySelectorAll(".step")];
    const $ = id => document.getElementById(id);

    let currentStep = 1;
    let toastTimer;
    let submitting = false;

    const today = new Date();
    const localDate = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
    ].join("-");

    $("allocatedOn").value = localDate;

    $("registrationDate").textContent = today.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });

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

            numberBox.innerHTML = number < step
                ? '<i class="fa-solid fa-check"></i>'
                : String(number).padStart(2, "0");
        });

        $("stepCounter").innerHTML =
            String(step).padStart(2, "0") + " <span>/ 03</span>";

        updateProgress();

        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function validatePanel(step) {
        const panel = document.querySelector(
            `.form-panel[data-panel="${step}"]`
        );

        const fields = panel.querySelectorAll(
            "input[required], select[required], textarea[required]"
        );

        for (const field of fields) {
            if (!field.checkValidity()) {
                showStep(step);
                field.reportValidity();
                field.focus();
                return false;
            }
        }

        return true;
    }

    document.querySelectorAll(".next-step").forEach(button => {
        button.addEventListener("click", () => {
            if (!validatePanel(currentStep)) return;

            if (currentStep < 3) {
                showStep(currentStep + 1);
                showToast("Section completed successfully.");
            }
        });
    });

    document.querySelectorAll(".previous-step").forEach(button => {
        button.addEventListener("click", () => {
            if (currentStep > 1) showStep(currentStep - 1);
        });
    });

    steps.forEach(button => {
        button.addEventListener("click", () => {
            const target = Number(button.dataset.step);

            if (target <= currentStep) {
                showStep(target);
            } else if (target === currentStep + 1) {
                if (validatePanel(currentStep)) showStep(target);
            } else {
                showToast(
                    "Please complete the previous step first.",
                    "Complete previous step"
                );
            }
        });
    });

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
        subtype.innerHTML = "";

        if (!this.value) {
            subtype.disabled = true;
            subtype.add(new Option("First select case type", ""));
        } else {
            subtype.disabled = false;
            subtype.add(new Option("Select case subtype", ""));

            (subtypeOptions[this.value] || []).forEach(option => {
                subtype.add(new Option(option, option));
            });
        }

        updateSnapshot();
        updateProgress();
    });

    document.querySelectorAll(".choice-group").forEach(group => {
        group.querySelectorAll(".choice").forEach(choice => {
            choice.addEventListener("click", () => {
                group.querySelectorAll(".choice").forEach(item => {
                    item.classList.remove("selected");
                });

                choice.classList.add("selected");
                choice.querySelector("input").checked = true;
            });
        });
    });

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
            const value = Math.max(0, Number(input.value) || 0);

            if (input.dataset.type === "initial") initial += value;
            if (input.dataset.type === "balance") balance += value;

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

    $("addCharge").addEventListener("click", () => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>
                <input class="custom-charge-name"
                       type="text" placeholder="Charge name" required>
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
                <input class="charge-amount" type="number"
                       min="0" step="0.01" value="0" data-type="other">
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
        const button = event.target.closest(".delete-row");

        if (button) {
            button.closest("tr").remove();
            calculateBill();
            showToast("Charge removed.");
        }
    });

    function getField(name) {
        const field = form.elements.namedItem(name);
        return field ? String(field.value).trim() : "";
    }

    function selectedText(name) {
        const field = form.elements.namedItem(name);
        if (!field || !field.selectedOptions || !field.selectedOptions.length) {
            return "";
        }
        return field.selectedOptions[0].textContent.trim();
    }

    function updateSnapshot() {
        $("snapshotClient").textContent =
            selectedText("client") || "Not selected";

        $("snapshotType").textContent =
            getField("caseType") || "Not selected";

        $("snapshotAdvocate").textContent =
            selectedText("advocate") || "Not assigned";

        $("snapshotStage").textContent =
            getField("caseStage") || "Not selected";

        $("snapshotReference").textContent =
            getField("caseNumber")
                ? "CASE / " + getField("caseNumber") + " / 2026"
                : "Not assigned yet";
    }

    function updateProgress() {
        const importantFields = [
            "client", "caseType", "caseNumber",
            "state", "court", "advocate"
        ];

        let completed = importantFields.filter(name => getField(name)).length;

        if (getField("caseManager")) completed++;
        if (getField("caseAmount")) completed++;
        if (getField("caseStage")) completed++;
        if (form.querySelector('input[name="caseToBe"]:checked')) completed++;
        if (form.querySelector('input[name="filingType"]:checked')) completed++;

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

    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[character]);
    }

    function createReview() {
        const items = [
            ["Client", selectedText("client") || "Not selected"],
            ["Case Type", getField("caseType") || "Not selected"],
            ["Case Number", getField("caseNumber") || "Not entered"],
            ["Advocate", selectedText("advocate") || "Not assigned"],
            ["Case Strategy", form.querySelector('input[name="caseToBe"]:checked')?.value || ""],
            ["Total Bill", $("grandTotal").textContent]
        ];

        $("reviewDetails").innerHTML = items.map(item => `
            <div>
                <span>${escapeHTML(item[0])}</span>
                <strong>${escapeHTML(item[1])}</strong>
            </div>
        `).join("");
    }

    form.addEventListener("submit", event => {
        if (submitting) return;

        event.preventDefault();

        for (let step = 1; step <= 3; step++) {
            if (!validatePanel(step)) return;
        }

        const emptyNames = [
            ...document.querySelectorAll(".custom-charge-name")
        ].filter(input => !input.value.trim());

        if (emptyNames.length) {
            showStep(3);
            showToast("Enter a name for every custom charge.", "Missing charge name");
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

    function collectBillingData() {
        const billing = {
            advocate_fee: 0,
            initial_fee: 0,
            balance_fee: 0,
            misc_charges: 0,
            certify_copy_charges: 0,
            court_fee: 0,
            clerical_fee: 0,
            other_charges: 0,
            custom_charges: []
        };

        document.querySelectorAll("#chargeRows tr").forEach(row => {
            const amountInput = row.querySelector(".charge-amount");
            if (!amountInput) return;

            const amount = Math.max(0, Number(amountInput.value) || 0);
            const nameInput = row.querySelector(".custom-charge-name");

            if (nameInput) {
                billing.custom_charges.push({
                    name: nameInput.value.trim(),
                    type: row.querySelector(".custom-charge-type").value,
                    amount: amount
                });
                return;
            }

            const label = row.querySelector("td strong")?.textContent.trim();

            const mapping = {
                "Advocate Fee": "advocate_fee",
                "Initial Fee": "initial_fee",
                "Balance Fee": "balance_fee",
                "Court Fee": "court_fee",
                "Clerical Fee": "clerical_fee",
                "Miscellaneous Charges": "misc_charges",
                "Certification Copy Charges": "certify_copy_charges"
            };

            const key = mapping[label] || "other_charges";
            billing[key] += amount;
        });

        return billing;
    }

    $("confirmSave").addEventListener("click", () => {
        const billingInput = document.createElement("input");
        billingInput.type = "hidden";
        billingInput.name = "billing_data";
        billingInput.value = JSON.stringify(collectBillingData());

        form.appendChild(billingInput);

        $("reviewModal").classList.remove("show");
        submitting = true;
        $("confirmSave").disabled = true;
        $("confirmSave").textContent = "Saving...";

        form.submit();
    });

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

        $("chargeRows").querySelectorAll(".custom-charge-name").forEach(input => {
            input.closest("tr").remove();
        });

        $("chargeRows").querySelectorAll(".charge-amount").forEach(input => {
            input.value = 0;
        });

        $("allocatedOn").value = localDate;
        $("reviewModal").classList.remove("show");

        showStep(1);
        calculateBill();
        updateSnapshot();
        updateProgress();

        showToast("All fields have been reset.");
    }

    $("resetTop").addEventListener("click", resetForm);

    $("backBtn").addEventListener("click", () => {
        if (confirm("Leave this registration page? Unsaved changes may be lost.")) {
            window.location.href = "/";
        }
    });

    calculateBill();
    updateSnapshot();
    updateProgress();
    showStep(1);
});
