from flask import Flask
from flask_wtf import FlaskForm
from wtforms import StringField,PasswordField,SubmitField,EmailField
from wtforms.validators import DataRequired,length,Email


class RegisterForm(FlaskForm):
    name=StringField('name',validators=[DataRequired()])
    email=EmailField('email',validators=[DataRequired(),Email()])
    password=PasswordField('password',validators=[DataRequired(),length(max=8)])
    confirm_password=PasswordField('confirm_password',validators=[DataRequired(),length(max=8)])
    submit=SubmitField('registerForm')
    

class LoginForm(FlaskForm):
    email=EmailField('email',validators=[DataRequired(),Email()])
    password=PasswordField('password',validators=[DataRequired(),length(max=8)])
    submit=SubmitField('LoginForm')
   
    