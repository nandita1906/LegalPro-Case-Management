 <div align="center">

# ⚖️ LegalPro

### LEGAL CASE MANAGEMENT SYSTEM

A Django-powered platform for organizing and managing legal operations.

**Python · Django · HTML · CSS · JavaScript · SQLite**

[View Repository](https://github.com/nandita1906/LegalPro-Case-Management)

</div>

---

## 📌 About The Project

**LegalPro** is a web-based Legal Case Management System developed to simplify legal office operations.

The project aims to provide a centralized platform for managing legal cases, clients, advocates, documents, billing and other legal activities.

## ✨ Modules & Features

| Module | Functionality |
|:---|:---|
| **Dashboard** | Central workspace for legal operations |
| **Case Management** | Case registration, listing, search and case details |
| **Client Management** | Client records and information |
| **Advocate Management** | Advocate profiles and details |
| **Documents** | Case document management |
| **Billing & Invoices** | Invoice records and charge calculations |
| **Reports** | Reporting module |
| **Accounts** | User account management |

## 🛠️ Technology Stack

| Technology | Purpose |
|:---|:---|
| Python | Backend programming |
| Django | Web application framework |
| HTML5 | Page structure |
| CSS3 | User interface and styling |
| JavaScript | Frontend interactions |
| SQLite | Database |
| Git & GitHub | Version control |

## 📂 Project Structure

```text
LegalPro-Case-Management/
│
├── accounts/
├── advocates/
├── billing/
├── cases/
├── clients/
├── config/
├── dashboard/
├── documents/
├── reports/
├── static/
├── templates/
├── manage.py
├── requirements.txt
├── .gitignore
└── README.md
```

## 🚀 Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/nandita1906/LegalPro-Case-Management.git
cd LegalPro-Case-Management
```

### 2. Create a virtual environment

```powershell
python -m venv venv
```

### 3. Activate the environment

```powershell
.\venv\Scripts\Activate.ps1
```

### 4. Install dependencies

```bash
pip install -r requirements.txt
```

### 5. Apply migrations

```bash
python manage.py migrate
```

### 6. Create administrator account

```bash
python manage.py createsuperuser
```

### 7. Run the application

```bash
python manage.py runserver
```

Open in your browser:

- Application: http://127.0.0.1:8000/
- Case Registration: http://127.0.0.1:8000/cases/new/
- Admin Panel: http://127.0.0.1:8000/admin/

## 📊 Current Development Status

- Multi-step case registration interface
- Client and advocate database integration
- Case, client, advocate and invoice models
- Case listing and detail interfaces
- Case search and status filtering
- Invoice calculation logic

**Project status:** Work in progress. Individual workflows are being tested and enhanced.

## 🔮 Future Enhancements

- Complete CRUD operations across management modules
- Case editing and advanced tracking
- Document upload and download
- Complete billing workflows
- Dashboard analytics and reports
- Improved authentication and access control
- Automated testing and deployment

## 🔐 Security

- Secret keys and credentials should not be committed.
- Local databases and virtual environments are excluded from version control.
- Production deployment requires additional security configuration.

## 👩‍💻 Developer

**Nandita Roy**

- GitHub: [@nandita1906](https://github.com/nandita1906)
- Repository: [LegalPro Case Management](https://github.com/nandita1906/LegalPro-Case-Management)

---

<div align="center">

**LegalPro — Organizing Legal Work, One Case at a Time.**

*Developed as an internship project.*

</div>