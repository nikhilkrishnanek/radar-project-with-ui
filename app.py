
from flask import Flask, render_template, jsonify, request, redirect, session
import random, time

app = Flask(__name__)
app.secret_key = "secure_radar_key"

USERS = {
    "admin": {"password": "123", "role": "admin"},
    "operator": {"password": "op123", "role": "operator"},
    "viewer": {"password": "view", "role": "viewer"}
}

@app.route("/login", methods=["GET","POST"])
def login():
    if request.method == "POST":
        u = request.form["user"]
        p = request.form["pass"]
        if u in USERS and USERS[u]["password"] == p:
            session["user"] = u
            session["role"] = USERS[u]["role"]
            return redirect("/")
    return render_template("login.html")

@app.route("/logout")
def logout():
    session.clear()
    return redirect("/login")

@app.route("/")
def dashboard():
    if "user" not in session:
        return redirect("/login")
    return render_template("dashboard.html", role=session["role"])

@app.route("/api/radar")
def radar_api():
    targets = []
    for i in range(random.randint(2,5)):
        conf = round(random.uniform(0.6,0.95),2)
        targets.append({
            "id": f"TGT-{i+1}",
            "type": random.choice(["Drone","Aircraft","Bird"]),
            "confidence": conf,
            "threat": "HIGH" if conf>0.85 else "MEDIUM",
            "theta": random.uniform(0,360),
            "range": random.uniform(20,140)
        })
    return jsonify({"targets": targets, "time": time.strftime("%H:%M:%S")})

if __name__ == "__main__":
    app.run(debug=True)
