from flask import Blueprint,session,flash,request,url_for,redirect,render_template
from app import mysql
from functools import wraps
import uuid


teacher_bp=Blueprint('teacher_bp',__name__)

def teacher_required(f):
    @wraps(f)
    def fun_teacher(*args,**kwarg):
        if "teacher_id" not in session:
            return redirect(url_for("auth_bp.login"))
        if session.get('role') != 'teacher':
            flash('Please login as administrator to access this page.', 'warning')
            return redirect(url_for("auth_bp.login"))
        return f(*args,**kwarg)
    return fun_teacher


def viewteacher():
    cur=mysql.connection.cursor()
    cur.execute("SELECT * FROM teachers")
    teacherView=cur.fetchall()
    return teacherView


@teacher_bp.route('/teacherdashboard')
@teacher_required
def teacherdashboard():
    return render_template('teacher/dashboard.html')

@teacher_bp.route('/result')
@teacher_required
def result():
    return render_template('teacher/result.html')

@teacher_bp.route('/profile')
@teacher_required
def profile():
    return render_template('teacher/profile.html')

# @teacher_bp.route('/viewTeacher')
# def viewTeacher():
#    views=viewTeacher()
#    return render_template('teacher/profile.html')

@teacher_bp.route('/createQuiz')
def createQuiz():
    
    return render_template('teacher/createQuiz.html')

@teacher_bp.route('/add_quiz', methods=['POST'])
def add_quiz():
    data = request.get_json()

    teacher_id = session['user_id']

    title = data['title']
    description = data['description']
    category = data['category']
    time_limit = data['timeLimit']
    passing_score = data['passingScore']
    questions = data['questions']

    cur = mysql.connection.cursor()
    # Generate a unique UUID for the quiz
    quiz_uuid = str(uuid.uuid4())

    # Save quiz
    cur.execute("""
        INSERT INTO quizzes 
        (teacher_id,title,description,category,quizScore,quizQuestion,duration,uuid)
        VALUES (%s,%s,%s,%s,%s,%s,%s,%s)
    """, (
        teacher_id,
        title,
        description,
        category,
        passing_score,
        time_limit,
        len(questions),
        quiz_uuid
    ))

    quiz_id = cur.lastrowid

    # Save questions
    for q in questions:
        cur.execute("""
            INSERT INTO quiz_mcq
            (quiz_id,question,option_a,option_b,option_c,option_d,correct_option)
            VALUES (%s,%s,%s,%s,%s,%s,%s)
        """, (
            quiz_id,
            q['text'],
            q['options'][0],
            q['options'][1],
            q['options'][2] if len(q['options']) > 2 else None,
            q['options'][3] if len(q['options']) > 3 else None,
            q['correctAnswer']
        ))

    mysql.connection.commit()
    cur.close()

    quiz_url = url_for('student_bp.take_mcq', quiz_uuid=quiz_uuid, _external=True)
    return {'status': 'success', 'quiz_url': quiz_url}

        

@teacher_bp.route('/viewQuiz')
def viewQuiz():
    cur=mysql.connection.cursor()
    cur.execute("SELECT * FROM quizzes")
    views=cur.fetchall()
    return render_template('teacher/viewQuiz.html',views=views)



#view REsult
@teacher_bp.route('/results')
@teacher_required
def results():

    cur = mysql.connection.cursor()
    cur.execute("SELECT * FROM student_results")
    results = cur.fetchall()
    cur.close()

    return render_template("teacher/results.html", results=results)





@teacher_bp.route('/logout')
@teacher_required
def logout():
    session.clear()
    flash("You have been logged out successfully.", "info")
    return redirect(url_for("auth_bp.login"))

 