from flask import Flask as fl, render_template, request,redirect,url_for
import numpy as np
import pickle

app = fl(__name__)

@app.route("/",methods=['GET','POST'])
def welcome():
    if(request.method=='POST'):
        action=request.form['action']
        if(action=='predict'):
            return redirect(url_for('cycle__life'))
        else:
            return redirect(url_for('explain'))

    return render_template("welcome.html")

@app.route("/predict", methods=['GET', 'POST'])
def cycle__life():
    if request.method == 'POST':
        l = []
        l.append(float(request.form['IR']))
        l.append(float(request.form['QC']))
        l.append(float(request.form['QD']))
        l.append(float(request.form['Tavg']))
        l.append(float(request.form['Tmin']))
        l.append(float(request.form['Tmax']))
        l.append(float(request.form['chargetime']))
        l.append(float(request.form['cycle']))

        l = np.array(l)
        l = np.log1p(l).reshape(1, -1)

        with open('standard_scaler.pkl', 'rb') as f:
            sc = pickle.load(f)
        l = sc.transform(l)

        with open('battery.pkl', 'rb') as f:
            model = pickle.load(f)

        val = float(model.predict(l)[0])

        return render_template('result.html', val=val)

    return render_template('index.html')



@app.route('/explanation')
def explain():
    return render_template('feature.html')


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=10000, debug=True)