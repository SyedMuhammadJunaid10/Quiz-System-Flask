from flask import Blueprint,session,flash,request,url_for,redirect,render_template
from app import mysql
import stripe


main_bp=Blueprint('main_bp',__name__)

@main_bp.route('/')
def index():
    cur=mysql.connection.cursor()
    cur.execute("SELECT * FROM plans")
    plans=cur.fetchall()
    cur.close()
    return render_template('index.html',plans=plans)

@main_bp.route('/payment_subscription/<int:plan_id>',methods=["POST"])
def payment_subscription(plan_id):
    if "user_id" not in session:
        return redirect(url_for("auth_bp.login"))
    
    user_id=session['user_id']
        
    cur=mysql.connection.cursor()
    cur.execute("SELECT name,price FROM plans WHERE id=%s",(plan_id,))
    plans=cur.fetchone()
    
    checkout_session = stripe.checkout.Session.create(
        payment_method_types=['card'],
        client_reference_id=session['user_id'],
        line_items=[{
            'price_data':{
                'currency':'usd',
                'product_data':{
                    'name':plans[0],
                },
                'unit_amount':int(float(plans[1])*100),
            },
            'quantity':1,
        }],
        mode='payment',
        success_url=url_for('main_bp.payment_success',_external=True)+'?session_id={CHECKOUT_SESSION_ID}',
        cancel_url=url_for('main_bp.payment_cancel',_external=True),
    )
    
    print("Stripe User ID:", checkout_session.client_reference_id)

    
    cur.execute("""
                INSERT INTO admin_subscriptions (user_id,plan_id,stripe_session_id,plan_name,payment_status)
                VALUES (%s,%s,%s,%s,'pending')
                """,(user_id,plan_id,checkout_session.id,plans[0]))
    mysql.connection.commit()
    
    return redirect(checkout_session.url)

@main_bp.route('/payment-success')
def payment_success():
    session_id = request.args.get('session_id')
    
    stripe_session = stripe.checkout.Session.retrieve(session_id)
    
    if stripe_session.payment_status != 'paid':
        return "Payment not successful", 400
    
    user_id = stripe_session.client_reference_id
    
    cur = mysql.connection.cursor()
    
    cur.execute("""
                UPDATE admin_subscriptions 
                SET payment_status=%s,
                    start_date=NOW(),
                    end_date=DATE_ADD(NOW(), INTERVAL 30 DAY),
                    status=%s
                WHERE stripe_session_id=%s
                """, ('paid', 'active', session_id))
    
    mysql.connection.commit()
    
     #  CHANGE USER ROLE TO ADMIN 
    cur.execute("""
        UPDATE users
        SET role = %s
        WHERE id = %s
    """, ('admin', user_id))

    mysql.connection.commit()
    cur.close()
    
    session['role'] = 'admin'

    
    flash("Payment Successful 🎉", "success")
    return redirect(url_for('main_bp.index'))

@main_bp.route('/payment-cancel')
def payment_cancel():
    flash("Payment Cancelled ❌", "warning")
    return redirect(url_for('main_bp.index'))

    

    

