from flask import Blueprint,session,flash,request,url_for,redirect,render_template
from app import mysql
from functools import wraps
from werkzeug.security import check_password_hash,generate_password_hash



admin_bp=Blueprint('admin_bp',__name__)

def admin_required(f):
    @wraps(f)
    def fun_admin(*args,**kwarg):
        if "user_id" not in session:
            return redirect(url_for("auth_bp.login"))
        if session.get('role') != 'admin':
            flash('Please login as administrator to access this page.', 'warning')
            return redirect(url_for("auth_bp.login"))
        return f(*args,**kwarg)
    return fun_admin


                
        
@admin_bp.route('/admindashboard')
@admin_required
def admindashboard():
    admin_id=session.get('user_id')
    cur=mysql.connection.cursor()
    print(admin_id)
    
    
    cur.execute("""
        SELECT COUNT(*)
        FROM teachers
        WHERE status = 'active'
        AND admin_id = %s
    """, (admin_id,))
    active_teachers= cur.fetchone()[0]

    # Count quizzes created by teachers under this admin
    cur.execute("""
        SELECT COUNT(q.id)
        FROM quizzes q
        JOIN teachers t ON q.teacher_id = t.id
        WHERE t.admin_id = %s
    """, (admin_id,))
    total_quizzes = cur.fetchone()[0]
    
    cur.execute("""
        SELECT plan_name
        FROM admin_subscriptions
        WHERE user_id=%s
        ORDER BY id DESC
        LIMIT 1
    """, (admin_id,))
    subscription = cur.fetchone()[0]
    
    cur.execute("SELECT * FROM teachers")
    teacherShow=cur.fetchall()
    
    cur.close()
    return render_template('admin/Dashboard.html',active_teachers=active_teachers,total_quizzes=total_quizzes,subscription=subscription,teacherShow=teacherShow)

@admin_bp.route('/teachers')
@admin_required
def teachers():
    cur=mysql.connection.cursor()
    cur.execute("SELECT t.id,t.name,t.email,t.subject,t.status,t.created,count(q.id) FROM teachers t JOIN quizzes q ON t.id=q.teacher_id")
    teachers=cur.fetchall()
    
    return render_template('admin/teacher.html',teachers=teachers)

@admin_bp.route('/add_teachers',methods=["POST","GET"])
@admin_required
def add_teachers():
    if request.method=="POST":
        name=request.form.get('fullname')
        email=request.form.get('email')
        password=request.form['password']
        status=request.form.get('status')
        subject=request.form.get('subject')
        admin_id = session['user_id']
        
        cur=mysql.connection.cursor()
        hash_password=generate_password_hash(password)
        cur.execute(
            """ INSERT INTO teachers (name,email,password,subject,status,admin_id) VALUES(%s,%s,%s,%s,%s,%s)
                    """,
                    (name,email,hash_password,subject,status,admin_id)
                    )
        mysql.connection.commit()
        cur.close() 
        print("Teacher Data Add!")
        flash("Teacher Add Successfully","success")
        return redirect(url_for('admin_bp.teachers'))   
    
    return render_template('admin/teacher.html')

@admin_bp.route('/quiz')
@admin_required
def quiz():
    return render_template('admin/quiz.html')

@admin_bp.route('/subscriptions')
@admin_required
def subscriptions():
    return render_template('admin/subscription.html')

@admin_bp.route('/report')
@admin_required
def report():
    return render_template('admin/report.html')

@admin_bp.route('/setting')
@admin_required
def setting():
    return render_template('admin/setting.html')



@admin_bp.route('/logout')
@admin_required
def lagout():
    session.clear()
    flash("You have been logged out successfully.", "info")
    return redirect(url_for("auth_bp.login"))