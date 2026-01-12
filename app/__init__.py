from flask import Flask
from flask_mysqldb import MySQL
import stripe
from dotenv import load_dotenv
import os
from flask_mail import Mail



load_dotenv()
mysql=MySQL()
mail=Mail()

def create_app():
    app=Flask(__name__)
    app.secret_key="super-key"
    
    stripe.api_key=os.getenv('STRIPE_SECRET_KEY')
    
    app.config['MYSQL_HOST']="localhost"
    app.config['MYSQL_USER']="root"
    app.config['MYSQL_PASSWORD']=""
    app.config['MYSQL_DB']="QuizCreateBank"
    
    mysql.init_app(app)
    
    #--------------Email Config-------------------
    app.config['MAIL_SERVER'] = 'smtp.gmail.com'
    app.config['MAIL_PORT'] = 587
    app.config['MAIL_USE_TLS'] = True
    app.config['MAIL_USERNAME'] = 'yourgmail@gmail.com'
    app.config['MAIL_PASSWORD'] = 'your_app_password'
    app.config['MAIL_DEFAULT_SENDER'] = 'yourgmail@gmail.com'

    mail.init_app(app)
    
    
  
    
    from app.Route.auth import auth_bp 
    from app.Route.main import main_bp 
    from app.Route.superadmin import superadmin_bp
    from app.Route.admin import admin_bp
    from app.Route.teacher import teacher_bp
    from app.Route.student import student_bp
    
    
    
    app.register_blueprint(auth_bp)
    app.register_blueprint(main_bp)
    app.register_blueprint(superadmin_bp)
    app.register_blueprint(admin_bp)
    app.register_blueprint(student_bp)
    
    app.register_blueprint(teacher_bp, url_prefix='/teacher')

    
    
    
    
    return app
    
    
        
    
    