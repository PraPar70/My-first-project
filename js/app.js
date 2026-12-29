
"use strict";


// ==========================================
// FILESURE - CIN & LLPIN VALIDATION ENGINE
// ==========================================

// State and Union Territory codes
const STATE_CODES = {
    AN: "Andaman and Nicobar Islands",
    AP: "Andhra Pradesh",
    AR: "Arunachal Pradesh",
    AS: "Assam",
    BR: "Bihar",
    CH: "Chandigarh",
    CG: "Chhattisgarh",
    DD: "Daman and Diu",
    DL: "Delhi",
    DN: "Dadra and Nagar Haveli",
    GA: "Goa",
    GJ: "Gujarat",
    HR: "Haryana",
    HP: "Himachal Pradesh",
    JK: "Jammu and Kashmir",
    JH: "Jharkhand",
    KA: "Karnataka",
    KL: "Kerala",
    LA: "Ladakh",
    LD: "Lakshadweep",
    MP: "Madhya Pradesh",
    MH: "Maharashtra",
    MN: "Manipur",
    ML: "Meghalaya",
    MZ: "Mizoram",
    NL: "Nagaland",
    OD: "Odisha",
    OR: "Odisha (legacy code)",
    PY: "Puducherry",
    PB: "Punjab",
    RJ: "Rajasthan",
    SK: "Sikkim",
    TN: "Tamil Nadu",
    TS: "Telangana",
    TR: "Tripura",
    UP: "Uttar Pradesh",
    UK: "Uttarakhand",
    UA: "Uttarakhand (legacy code)",
    WB: "West Bengal"
};

// Recognized CIN company classification codes

const COMPANY_TYPES = {
    PLC: "Public Limited Indian Non-Government Company",
    PTC: "Private Limited Indian Non-Government Company",
    OPC: "One Person Company",
    GOI: "Union Government Company",
    SGC: "State Government Company",
    FLC: "Foreign Public Limited Company Incorporated in India",
    FTC: "Foreign Private Limited Company Incorporated in India",
    NPL: "Section 8 / Non-Profit Company",
    ULL: "Unlimited Liability Public Company",
    ULT: "Unlimited Liability Private Company",
    GAP: "Guarantee and Association Public Company",
    GAT: "Guarantee and Association Private Company"
};


const MAX_IDENTIFIERS = 500;

let latestResults = [];

// ==========================================
// GENERAL HELPERS
// ==========================================

function createResult(input, type, valid, details, errors = []) {
    return {
        input,
        type,
        valid,
        details,
        errors
    };
}

// ==========================================
// CIN VALIDATION
// ==========================================

function validateCIN(cin) {
    const errors = [];
    const value = cin.toUpperCase();

    if (value.length !== 21) {
        errors.push(
            `Incorrect length: expected 21 characters, received ${value.length}.`
        );
    }

    if (!["L", "U"].includes(value[0])) {
        errors.push(
            "Character 1 must be L (listed) or U (unlisted)."
        );
    }

    if (value.length >= 6 && !/^\d{5}$/.test(value.slice(1, 6))) {
        errors.push(
            "Characters 2–6 must contain exactly five digits for the industry code."
        );
    }

    if (value.length >= 8) {
        const stateCode = value.slice(6, 8);

        if (!/^[A-Z]{2}$/.test(stateCode)) {
            errors.push(
                "Characters 7–8 must be a two-letter state or territory code."
            );
        } else if (!STATE_CODES[stateCode]) {
            errors.push(
                `Unknown state code: ${stateCode}.`
            );
        }
    }

    if (value.length >= 12) {
        const yearText = value.slice(8, 12);

        if (!/^\d{4}$/.test(yearText)) {
            errors.push(
                "Characters 9–12 must contain a four-digit incorporation year."
            );
        } else {
            const year = Number(yearText);

            if (year < 1857 || year > new Date().getFullYear()) {
                errors.push(
                    `Incorporation year ${year} is outside the supported range.`
                );
            }
        }
    }

    if (value.length >= 15) {
        const companyCode = value.slice(12, 15);

        if (!/^[A-Z]{3}$/.test(companyCode)) {
            errors.push(
                "Characters 13–15 must contain a three-letter company classification code."
            );
        } else if (!COMPANY_TYPES[companyCode]) {
            errors.push(
                `Unrecognized company classification code: ${companyCode}.`
            );
        }
    }

    if (value.length >= 21) {
        const registrationNumber = value.slice(15, 21);

        if (!/^\d{6}$/.test(registrationNumber)) {
            errors.push(
                "Characters 16–21 must contain six registration digits."
            );
        } else if (/^0+$/.test(registrationNumber)) {
            errors.push(
                "The registration number cannot be all zeros."
            );
        }
    }

    const details = {
        entity: "Company",
        listingStatus:
            value[0] === "L" ? "Listed" :
            value[0] === "U" ? "Unlisted" : "Unknown",
        industryCode:
            /^\d{5}$/.test(value.slice(1, 6))
                ? value.slice(1, 6) : "Unknown",
        state:
            STATE_CODES[value.slice(6, 8)] || "Unknown",
        incorporationYear:
            /^\d{4}$/.test(value.slice(8, 12))
                ? value.slice(8, 12) : "Unknown",
        companyType:
            COMPANY_TYPES[value.slice(12, 15)] || "Unknown",
        registrationNumber:
            /^\d{6}$/.test(value.slice(15, 21))
                ? value.slice(15, 21) : "Unknown"
    };

    return createResult(
        cin,
        "CIN",
        errors.length === 0,
        details,
        errors
    );
}

// ==========================================
// LLPIN VALIDATION
// ==========================================


// ==========================================
// LLPIN VALIDATION
// ==========================================

function validateLLPIN(llpin) {
    const value = llpin.trim().toUpperCase();
    const errors = [];

    if (!/^[A-Z]{3}-?\d{4}$/.test(value)) {
        errors.push(
            "Invalid LLPIN format. Expected three letters followed by four digits, with an optional hyphen. Example: AAA-1234."
        );
    }

    return createResult(
        llpin,
        "LLPIN",
        errors.length === 0,
        {
            entity: "Limited Liability Partnership",
            listingStatus: "Not applicable",
            industryCode: "Not encoded",
            state: "Not encoded in LLPIN",
            incorporationYear: "Not encoded in LLPIN",
            companyType: "Limited Liability Partnership",
            registrationNumber: "Not separately encoded"
        },
        errors
    );
}

// ==========================================
// IDENTIFIER DETECTION
// ==========================================

function validateIdentifier(identifier) {
    const value = identifier.trim();

    if (!value) return null;

    // CIN identifiers begin with L or U
    if (/^[LU]/i.test(value)) {
        return validateCIN(value);
    }

    // Detect LLPINs, including malformed versions
    if (
        /^[A-Za-z]{1,5}-/.test(value) ||
        /^[A-Za-z]{3}\d/.test(value)
    ) {
        return validateLLPIN(value);
    }

    return createResult(
        value,
        "Unknown",
        false,
        {},
        [
            "Unrecognized identifier. Enter a 21-character CIN or an LLPIN such as AAA-1234."
        ]
    );
}


// ==========================================
// DISPLAY RESULTS
// ==========================================


// ==========================================
// SAFE HTML OUTPUT
// ==========================================

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}


function displayResults(results) {
    const container = document.getElementById("resultsContainer");
    const section = document.getElementById("resultsSection");

    container.replaceChildren();

    const validCount = results.filter(item => item.valid).length;
    const invalidCount = results.length - validCount;

    document.getElementById("resultSummary").textContent =
        `${results.length} checked · ${validCount} valid · ${invalidCount} invalid`;

    results.forEach(result => {
        const card = document.createElement("article");
        card.className = "result-card";

        const statusClass = result.valid ? "valid" : "invalid";
        const statusText = result.valid
            ? "Format valid"
            : "Invalid";

        const fields = result.valid
            ? Object.entries(result.details).map(([key, value]) => `
                <div class="result-item">
                    <small>${escapeHTML(formatLabel(key))}</small>
                    <strong>${escapeHTML(value)}</strong>
                </div>
            `).join("")
            : "";

        const errors = result.errors.map(error => `
            <div class="error-message">${escapeHTML(error)}</div>
        `).join("");

        card.innerHTML = `
            <div class="result-top">
                <span class="result-number">${escapeHTML(result.input)}</span>
                <span class="status ${statusClass}">${statusText}</span>
            </div>

            <div class="result-item">
                <small>Identifier type</small>
                <strong>${escapeHTML(result.type)}</strong>
            </div>

            ${result.valid ? `
                <div class="result-grid">
                    ${fields}
                </div>
                <div class="disclaimer">
                    Format validated only. MCA registration and current status have not been verified.
                </div>
            ` : errors}
        `;

        container.appendChild(card);
    });

    section.hidden = false;
}

function formatLabel(key) {
    const labels = {
        entity: "Entity type",
        listingStatus: "Listing status",
        industryCode: "Industry code",
        state: "State / Territory",
        incorporationYear: "Incorporation year",
        companyType: "Company type",
        registrationNumber: "Registration number"
    };

    return labels[key] || key;
}

// ==========================================
// INPUT COUNTER
// ==========================================

const input = document.getElementById("cinInput");
const inputCount = document.getElementById("inputCount");

function updateInputCount() {
    const count = input.value
        .split(/\r?\n/)
        .filter(line => line.trim().length > 0)
        .length;

    inputCount.textContent =
        `${count} identifier${count === 1 ? "" : "s"}`;
}

input.addEventListener("input", updateInputCount);

// ==========================================
// CHECK BUTTON
// ==========================================

document.getElementById("checkBtn").addEventListener("click", () => {
    const lines = input.value
        .split(/\r?\n/)
        .map(line => line.trim())
        .filter(Boolean);

    if (lines.length === 0) {
        alert("Please enter at least one CIN or LLPIN.");
        input.focus();
        return;
    }

    if (lines.length > MAX_IDENTIFIERS) {
        alert(`Maximum ${MAX_IDENTIFIERS} identifiers allowed per check.`);
        return;
    }

    latestResults = lines.map(validateIdentifier);

    displayResults(latestResults);
});

// ==========================================
// CLEAR BUTTON
// ==========================================

document.getElementById("clearBtn").addEventListener("click", () => {
    input.value = "";
    latestResults = [];

    updateInputCount();

    document.getElementById("resultsContainer").replaceChildren();
    document.getElementById("resultsSection").hidden = true;

    input.focus();
});

// ==========================================
// CSV EXPORT
// ==========================================

document.getElementById("exportBtn").addEventListener("click", () => {
    if (latestResults.length === 0) {
        alert("There are no results to export.");
        return;
    }

    const headers = [
        "Input",
        "Identifier Type",
        "Format Valid",
        "Entity",
        "Listing Status",
        "Industry Code",
        "State",
        "Incorporation Year",
        "Company Type",
        "Registration Number",
        "Errors"
    ];

    const rows = latestResults.map(result => {
        const details = result.details;

        return [
            result.input,
            result.type,
            result.valid ? "Yes" : "No",
            details.entity || "",
            details.listingStatus || "",
            details.industryCode || "",
            details.state || "",
            details.incorporationYear || "",
            details.companyType || "",
            details.registrationNumber || "",
            result.errors.join("; ")
        ];
    });

    const csv = [headers, ...rows]
        .map(row => row.map(value =>
            `"${String(value ?? "").replace(/"/g, '""')}"`
        ).join(","))
        .join("\r\n");

    const blob = new Blob(
        ["\uFEFF" + csv],
        { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "filesure-validation-results.csv";
    link.click();

    URL.revokeObjectURL(url);
});

// ==========================================
// INITIALIZE
// ==========================================

updateInputCount();

console.log("FileSure validation engine initialized.");
