from flask import Blueprint, render_template, redirect, url_for, flash, session, request
from werkzeug.security import generate_password_hash, check_password_hash
from app.form import RegisterForm, LoginForm
from app import mysql
from firebase_config import auth as firebase_auth
from firebase_config import auth


auth_bp = Blueprint('auth_bp', __name__)

# ===== Registration =====
@auth_bp.route("/register", methods=["GET", "POST"])
def register():
    form = RegisterForm()
    if form.validate_on_submit():
        name = form.name.data
        email = form.email.data
        password = form.password.data
        



        try:
            
            user = auth.create_user(
            email="user@example.com",
             password="password123"
            )
            # 🔹 Create user in Firebase
            fb_user = firebase_auth.create_user_with_email_and_password(email, password)
            firebase_auth.send_email_verification(fb_user['idToken'])

            # 🔹 Save user in MySQL
            cursor = mysql.connection.cursor()
            cursor.execute(
                "INSERT INTO users (name, email, password, role) VALUES (%s,%s,%s,%s)",
                (name, email, generate_password_hash(password), "normal_user")
            )
            mysql.connection.commit()
            cursor.close()

            flash("Verification email sent! Please check your inbox.", "success")
            return redirect(url_for("auth_bp.login"))

        except Exception as e:
            print("Firebase error:", e)
            flash("Email already exists or password too weak", "danger")

    return render_template("register.html", form=form)

# ===== Login =====
@auth_bp.route("/login", methods=["GET", "POST"])
def login():
    form = LoginForm()
    if form.validate_on_submit():
        email = form.email.data
        password = form.password.data
        cursor = mysql.connection.cursor()

        # 1️⃣ Try MySQL admin/super admin
        cursor.execute("SELECT * FROM users WHERE email=%s", (email,))
        user = cursor.fetchone()

        if user and user[4] in ["super admin", "admin"]:
            if check_password_hash(user[3], password):
                session['user_id'] = user[0]
                session['email']=user[2]
                session['role'] = user[4].lower()
                if user[4] == "super admin":
                    return render_template("superAdmin/dashboard.html")
                else:
                    return render_template("admin/Dashboard.html")
            else:
                flash("Invalid email or password", "danger")
                return redirect(url_for("auth_bp.login"))

        # 2️⃣ Normal user (Firebase + MySQL)
        elif user and user[4] == "normal_user":
            try:
                fb_user = firebase_auth.sign_in_with_email_and_password(email, password)
                info = firebase_auth.get_account_info(fb_user['idToken'])
                if not info['users'][0]['emailVerified']:
                    flash("Please verify your email first", "warning")
                    return redirect(url_for("auth_bp.login"))
            except Exception as e:
                print("Firebase login error:", e)
                flash("Invalid email or password", "danger")
                return redirect(url_for("auth_bp.login"))

            # Login successful
            session['user_id'] = user[0]
            session['email']=user[2]
            session['role'] = user[4]
            return redirect(url_for("main_bp.index"))

        # 3️⃣ Teacher login
        cursor.execute("SELECT * FROM teachers WHERE email=%s", (email,))
        teacher = cursor.fetchone()
        if teacher and check_password_hash(teacher[3], password):
            session['teacher_id'] = teacher[0]
            session['email']=teacher[2]
            
            session['role'] = "teacher"
            return render_template("teacher/Dashboard.html")

        flash("Login failed", "danger")
        return redirect(url_for("auth_bp.login"))

    return render_template("login.html", form=form)


# ===== Logout =====
@auth_bp.route("/logout")
def logout():
    session.clear()
    flash("You have been logged out.", "info")
    return redirect(url_for("auth_bp.login"))
