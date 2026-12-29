# FileSure — CIN & LLPIN Checker

A browser-based tool for bulk validation and structural analysis of Indian Corporate Identification Numbers (CIN) and Limited Liability Partnership Identification Numbers (LLPIN).

**Live Application:** https://prapar70.github.io/My-first-project/

**GitHub Repository:** https://github.com/PraPar70/My-first-project

## 1. Project Overview

FileSure helps users check the format of CIN and LLPIN identifiers. Users can enter multiple identifiers, one per line, and receive validation results with decoded information wherever applicable.

The application runs entirely in the browser. It does not require a backend server or database.

## 2. Features

- Bulk CIN and LLPIN input.
- Structural format validation.
- CIN field extraction and decoding.
- Identification of invalid formats and state codes.
- Display of company information derived from CIN fields.
- LLPIN format checking.
- Validation results with error messages.
- CSV export for Excel and spreadsheet applications.
- Clear input and reset functionality.
- Responsive user interface.
- Client-side processing.

## 3. Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and responsive layout |
| JavaScript | Validation logic and application functionality |
| Git | Version control |
| GitHub | Source code hosting |
| GitHub Pages | Free static website deployment |

## 4. Project Structure

```text
filesure-cin-checker/
│
├── ai-chats/
│
├── css/
│   └── style.css
│
├── js/
│   └── app.js
│
├── index.html
└── README.md
```

## 5. How It Works

### CIN Validation

The application checks the structural format of a 21-character CIN and extracts fields such as:

- Listing status
- Industry code
- State code
- Incorporation year
- Company type
- Registration number

### LLPIN Validation

The application checks the LLPIN format using three alphabetic characters followed by four digits, with an optional hyphen.

### Bulk Validation

1. Enter identifiers in the input area, one per line.
2. Click **Check identifiers**.
3. Review the validation results.
4. Export the results as a CSV file if required.

## 6. Running Locally

1. Clone the repository:

```bash
git clone https://github.com/PraPar70/My-first-project.git
```

2. Open the project folder:

```bash
cd My-first-project
```

3. Open `index.html` in a browser or use the VS Code Live Server extension.

No backend setup or database configuration is required.

## 7. Testing

The application was tested with valid-format and invalid-format examples.

| Test case | Expected result |
|---|---|
| Valid-format CIN | Accepted |
| CIN with unknown state code | Rejected |
| Valid-format LLPIN | Accepted |
| LLPIN with incorrect length | Rejected |
| LLPIN with non-numeric digits | Rejected |
| Bulk input | Multiple results displayed |
| CSV export | Opens in spreadsheet software |

## 8. Validation Limitations

FileSure performs structural format validation. It does not connect to the Ministry of Corporate Affairs (MCA) database.

Therefore, a format-valid identifier does not necessarily represent an active, registered, or genuine company or LLP.

The application does not independently verify the legal existence or current status of an entity.

## 9. Privacy

All identifier processing takes place locally in the user's browser. The application does not require users to create an account or submit identifiers to a backend server.

## 10. Deployment

The application is deployed using GitHub Pages.

**Live URL:** https://prapar70.github.io/My-first-project/

## 11. Future Improvements

- Integration with an authoritative MCA data source, subject to availability and access.
- More comprehensive validation against official identifier specifications.
- Additional export formats.
- Improved validation reporting.

## 12. Disclaimer

FileSure is an educational and informational project. It is not an official MCA service and should not be used as a substitute for verification through official government records.

---

**Developed as a student project.**