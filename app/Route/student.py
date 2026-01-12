from flask import Blueprint, request, render_template, redirect, url_for, jsonify
from app import mysql

student_bp = Blueprint("student_bp", __name__)


@student_bp.route("/quiz/<quiz_uuid>", methods=["GET", "POST"])
def quiz_page(quiz_uuid):
    # Handle GET request - render the quiz HTML with template variables
    if request.method == "GET":
        cur = mysql.connection.cursor()
        
        # Get quiz details including duration
        cur.execute("""
            SELECT id, title, duration
            FROM quizzes 
            WHERE uuid=%s
        """, (quiz_uuid,))
        
        quiz = cur.fetchone()
        cur.close()
        
        if not quiz:
            return "Quiz not found", 404
        
        # Render template with quiz data
        return render_template(
            "mcqShow.html",  # Change to your actual template file name
            quiz_uuid=quiz_uuid,
            duration=quiz[2] if quiz[2] else 10,  # Default 10 minutes if null
            quiz_title=quiz[1]
        )
    
    # Handle POST request - process student registration (your existing code)
    if not request.is_json:
        return jsonify({"error": "Content-Type must be application/json"}), 415
    
    data = request.get_json()
    studentName = data.get("studentName")
    studentEmail = data.get("studentEmail")
    studentId = data.get("studentId")
    
    # Your existing POST logic here...
    cur = mysql.connection.cursor()
    cur.execute("SELECT id, teacher_id FROM quizzes WHERE uuid=%s", (quiz_uuid,))
    quiz = cur.fetchone()
    
    if not quiz:
        return jsonify({"error": "Quiz not found"}), 404
    
    cur.execute("""
        INSERT INTO studentrecord (studentName, studentEmail, studentId, quiz_id,teacher_id)
        VALUES (%s,%s,%s,%s)
    """, (studentName, studentEmail, studentId, quiz[0],quiz[1]))
    
    mysql.connection.commit()
    cur.close()
    
    return jsonify({"status": "ok"})





# MCQ API
@student_bp.route("/take_mcq/<quiz_uuid>")
def take_mcq(quiz_uuid):
    cur = mysql.connection.cursor()
    cur.execute("SELECT id FROM quizzes WHERE uuid=%s", (quiz_uuid,))
    quiz = cur.fetchone()

    if not quiz:
        return jsonify([])

    cur.execute("""
        SELECT question, option_a, option_b, option_c, option_d, correct_option
        FROM quiz_mcq WHERE quiz_id=%s
    """, (quiz[0],))

    data = cur.fetchall()

    return jsonify([
        {
            "question": r[0],
            "options": [r[1], r[2], r[3], r[4]],
            "correct": r[5]
        } for r in data
    ])







@student_bp.route('/submit_result', methods=['POST'])
def submit_result():
    data = request.json

    cur = mysql.connection.cursor()
    cur.execute("""
        INSERT INTO student_results 
        (quiz_uuid, student_name, student_email, score, total)
        VALUES (%s,%s,%s,%s,%s)
    """, (
        data['quiz_uuid'],
        data['name'],
        data['email'],
        data['score'],
        data['total']
    ))
    mysql.connection.commit()
    cur.close()

    return jsonify({"status": "success"})


# @teacher_bp.route('/results')
# def results():
#     cur = mysql.connection.cursor()
#     cur.execute("SELECT * FROM quiz_results ORDER BY created_at DESC")
#     results = cur.fetchall()
#     cur.close()
#     return render_template("teacher/results.html", results=results)
# #

    