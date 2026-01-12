# 📝 Online Quiz Management System (Flask)

An **Online Quiz Management System** developed using **Python Flask, MySQL, HTML, CSS, JavaScript, and Bootstrap**.
This project provides a **role-based quiz platform** where **Super Admins,Admin, Teachers, and Students** can manage and participate in online quizzes efficiently.

---

## 📌 Project Overview

The Online Quiz Management System allows teachers to create quizzes with multiple-choice questions (MCQs) and share them with students using a unique quiz link. Students can attempt quizzes within a fixed time, and results are calculated automatically.

The system is designed with **secure authentication**, **role-based access**, and a **user-friendly interface**, making it suitable for educational institutions and training platforms.

---

## 🛠️ Technologies Used

* **Backend:** Python (Flask)
* **Frontend:** HTML, CSS, JavaScript, Bootstrap
* **Database:** MySQL
* **Authentication:** Flask Sessions,FIREBASE
* **Other Tools:** UUID, Jinja2 Templates

---

## 👥 User Roles & Permissions

### 🔑 Super Admin

* Login to super admin dashboard
* Manage admins and teachers
* View system-level information

### 👨‍🏫 Teacher

* Login to teacher dashboard
* Create quizzes
* Add MCQ questions
* Set quiz duration and passing score
* Generate unique quiz links
* View quiz results

### 👩‍🎓 Student

* Enter basic details (Name, Email, Student ID)
* Attempt quiz using quiz link
* View result after submission
* Automatic quiz timer

---

## ✨ Key Features

* Role-based authentication system
* MCQ-based quizzes
* Quiz timer functionality
* Automatic result calculation
* Secure session handling
* Unique quiz access using UUID
* Responsive and clean UI

---

## 🗂️ Project Structure

```
Quiz-System/
│
├── app/
│   ├── routes/
│   │   ├── auth.py
│   │   ├── superadmin.py
│   │   ├── teacher.py
│   │   ├── student.py
│   │   └── main.py
│   │
│   ├── templates/
│   ├── static/
│   └── __init__.py
│
├── database.sql
├── run.py
├── requirements.txt
└── README.md
```

---

## 🗄️ Database Design

Main database tables used:

* `users`
* `teachers`
* `quizzes`
* `quiz_mcq`
* `studentrecord`
* `plans`
* `admin_subscriptions`

> The SQL schema file is included in the project.

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/SyedMuhammadJunaid10/Quiz-System-Flask.git
cd quiz-system
```

---

### 2️⃣ Create Virtual Environment

```bash
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
```

---

### 3️⃣ Install Dependencies

```bash
pip install -r requirements.txt
```

---

### 4️⃣ Configure Database

* Create a MySQL database
* Import the provided `database.sql` file
* Update database credentials in the configuration file

---

### 5️⃣ Run the Application

```bash
python run.py
```

Open your browser and visit:

```
http://127.0.0.1:5000/
```

---

## 🔐 Authentication & Security

* Passwords are securely hashed
* Session-based authentication
* Role-based route protection

---

## 📸 Screenshots

*(You can add project screenshots here for better presentation on GitHub)*

---

## 🚧 Future Enhancements

* Question bank system
* Result analytics and reports
* Certificate generation
* Email notifications
* Online payment integration

---

## 🧪 Testing

-s Run the application locally

* Create quizzes as a teacher
* Attempt quizzes as a student
* Verify timer and result calculation

---

## 📄 License

This project is developed for **educational and learning purposes**.

---

## 👨‍💻 Author

**Syed Muhammad Junaid**
Flask & Web Developer

---

⭐ If you like this project, give it a star on GitHub!
