\# ⚖️ LegalPro – Legal Case Management System



A Django-based web application designed to simplify legal case management and organize day-to-day law office operations.



LegalPro aims to provide a centralized workspace for managing legal cases, clients, advocates, case documents, billing information, and reports.



<p align="center">

&#x20; <strong>Built with Python · Django · HTML · CSS · JavaScript · SQLite</strong>

</p>



\---



\## 📌 Project Overview



Managing legal cases involves maintaining client records, assigning advocates, tracking case progress, organizing documents, and handling billing.



LegalPro is being developed to bring these operations together in one web-based platform with a clean and user-friendly interface.



\## ✨ Modules \& Features



| Module | Description |

|---|---|

| Dashboard | Central workspace for case-management information |

| Case Management | Case registration, case details, search and status tracking |

| Client Management | Client information and records |

| Advocate Management | Advocate profiles and information |

| Documents | Case-related document management |

| Billing \& Invoices | Invoice information and charge calculations |

| Reports | Reporting module |

| Accounts | Authentication and account management |



\### Current Implementation



\- Custom multi-step case registration interface

\- Client and advocate selection from database records

\- Django models for cases, clients, advocates and invoices

\- Case listing interface with search and status filters

\- Case detail page

\- Invoice calculation logic

\- Initial Django project and application structure



\*\*Development status:\*\* Work in progress. End-to-end testing and completion of individual module workflows are ongoing.



\## 🛠️ Technology Stack



\*\*Backend\*\*

\- Python

\- Django



\*\*Frontend\*\*

\- HTML5

\- CSS3

\- JavaScript



\*\*Database\*\*

\- SQLite



\*\*Version Control\*\*

\- Git and GitHub



\## 📂 Project Structure



```text

LegalPro-Case-Management/

│

├── accounts/          # User accounts

├── advocates/         # Advocate management

├── billing/           # Billing and invoices

├── cases/             # Case management

├── clients/           # Client management

├── config/            # Django project settings

├── dashboard/         # Dashboard module

├── documents/         # Document management

├── reports/           # Reports module

│

├── static/

│   ├── css/

│   └── js/

│

├── templates/

│   └── cases/

│

├── manage.py

├── index.html

├── style.css

├── script.js

├── requirements.txt

├── .gitignore

└── README.md

```



\## ⚙️ Installation \& Setup



\### 1. Clone the repository



```bash

git clone https://github.com/nandita1906/LegalPro-Case-Management.git

cd LegalPro-Case-Management

```



\### 2. Create a virtual environment



\*\*Windows:\*\*



```powershell

python -m venv venv

```



Activate it:



```powershell

.\\venv\\Scripts\\Activate.ps1

```



\### 3. Install dependencies



```bash

pip install -r requirements.txt

```



\### 4. Apply database migrations



```bash

python manage.py migrate

```



\### 5. Create an administrator account



```bash

python manage.py createsuperuser

```



\### 6. Start the development server



```bash

python manage.py runserver

```



Open the application:



\- Application: http://127.0.0.1:8000/

\- Case Registration: http://127.0.0.1:8000/cases/new/

\- Admin Panel: http://127.0.0.1:8000/admin/



\## 🔐 Security Notes



\- Do not upload secret keys, passwords, environment files, or local database files.

\- Keep sensitive configuration outside version control.

\- Use environment-specific settings before deployment.

\- This project is currently intended for development and demonstration, not production deployment.



\## 🚀 Future Improvements



\- Complete CRUD workflows for clients and advocates

\- Complete case editing and status management

\- End-to-end invoice and billing verification

\- Document upload and download workflows

\- Dashboard statistics and reports

\- Improved authentication and authorization

\- Responsive UI improvements

\- Automated testing and deployment



\## 👩‍💻 Developer



\*\*Nandita Roy\*\*



\- GitHub: \[@nandita1906](https://github.com/nandita1906)

\- Project: \[LegalPro – Case Management System](https://github.com/nandita1906/LegalPro-Case-Management)



\---



<p align="center">

&#x20; <strong>LegalPro – Organizing Legal Work, One Case at a Time.</strong>

</p>



\*Developed as an internship project.\*



