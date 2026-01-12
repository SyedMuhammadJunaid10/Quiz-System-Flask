from flask import Blueprint,session,flash,request,url_for,redirect,render_template
from app import mysql
from functools import wraps


superadmin_bp=Blueprint('superadmin_bp',__name__)
def superadmin_required(f):
    @wraps(f)
    def fun_decorder(*arg,**kwargs):
        if 'user_id' not in session:
            return redirect(url_for("auth_bp.login"))
        if session.get('role') != 'super admin':
             flash('Please login as administrator to access this page.', 'warning')
             return redirect(url_for("auth_bp.login"))
        return f(*arg,**kwargs)
    return fun_decorder
             
            

@superadmin_bp.route('/superdashboard')
@superadmin_required
def superdashboard():
    cur=mysql.connection.cursor()
    cur.execute("SELECT COUNT(*) FROM users WHERE role='admin'")
    total_admins=cur.fetchone()[0]
    
    cur.execute("SELECT COUNT(*) FROM teachers  WHERE status='active'")
    active_teachers=cur.fetchone()[0]
    
    cur.execute("SELECT COUNT(*) FROM plans")
    total_plans=cur.fetchone()[0]
    
    cur.execute("SELECT sum(price) as revenue FROM admin_subscriptions a JOIN plans p ON a.plan_id=p.id WHERE p.status='active' and a.payment_status='paid'")
    revenue=cur.fetchone()[0]
    
    cur.execute("SELECT t.* ,u.name as admin_name FROM teachers t JOIN users u ON t.admin_id=u.id where u.role='admin'")
    all_users=cur.fetchall()
    
    cur.close()
    return render_template('superAdmin/dashboard.html',total_admins=total_admins,active_teachers=active_teachers,total_plans=total_plans,revenue=revenue,all_users=all_users)

@superadmin_bp.route('/admin')
@superadmin_required
def admin():
    cur=mysql.connection.cursor()
    cur.execute("SELECT * FROM users")
    users=cur.fetchall()
    
    cur.execute("SELECT count(*) FROM users WHERE role='super admin'")
    superAdmin=cur.fetchone()[0]
    
    cur.execute("SELECT count(*) FROM users WHERE role='admin'")
    total_admin=cur.fetchone()[0]
    
    cur.execute("SELECT count(*) FROM users WHERE status='active'")
    active_user=cur.fetchone()[0]
    cur.close()
    
    return render_template("superAdmin/admin.html",users=users,total_admin=total_admin,superAdmin=superAdmin,active_user=active_user)

@superadmin_bp.route('/teacher',methods=["POST","GET"])
@superadmin_required
def teacher():
    if request.method=="POST":
        name=request.form["fullname"]
        email=request.form["Email"]
        password=request.form["password"]
        subjecte=request.form["subject"]
        status=request.form["status"]
        
        
        
        
    
    return render_template('superAdmin/teacher.html')

@superadmin_bp.route('/payment')
@superadmin_required
def payment():
  cur=mysql.connection.cursor()
  cur.execute("SELECT * FROM plans")
  plans=cur.fetchall()
  cur.close()

  return render_template('superAdmin/payment.html',plans=plans)


@superadmin_bp.route('/add_payment', methods=['POST', 'GET'])
@superadmin_required
def add_payment():
    if request.method == 'POST':
        name = request.form['planName']
        description = request.form['planDescription']
        price = request.form['planPrice']
        duration = request.form['planDuration']
        quiz = request.form['Quiz']
        questions = request.form['question']
        status = request.form['status']
        
        features_list = request.form.getlist('features[]')
        features = ",".join(features_list)

        cursor = mysql.connection.cursor()
        cursor.execute("""
            INSERT INTO plans (name, price, status, questions, quiz, durations, features)
            VALUES (%s, %s, %s, %s, %s, %s, %s)
        """, (name, price, status, questions, quiz, duration, features))

        mysql.connection.commit()
        cursor.close()
        flash("Payment Plans Added!")
        return redirect(url_for('superadmin_bp.payment'))

    return render_template('superAdmin/payment.html')

@superadmin_bp.route('/payment/delete_plan/<int:id>')
@superadmin_required
def delete_plan(id):
    cur = mysql.connection.cursor()
    cur.execute("DELETE FROM plans WHERE id = %s", (id,))
    mysql.connection.commit()
    cur.close()

    flash("Payment plan deleted successfully.", "success")
    return redirect(url_for('superadmin_bp.payment'))

    

@superadmin_bp.route('/setting')
@superadmin_required
def setting():
    return render_template('superAdmin/setting.html')

@superadmin_bp.route('/logout')
@superadmin_required
def logout():
    session.clear()
    flash("You have been logged out successfully.", "info")
    return redirect(url_for("auth_bp.login"))


