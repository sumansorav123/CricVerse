from flask import Flask, render_template, jsonify
import requests
import json

app = Flask(__name__)

api_key = "25844336-148b-4dfe-9368-9eb8d351b267"

@app.route('/')
def index():
    url = f"https://api.cricapi.com/v1/currentMatches?apikey={api_key}&offset=0"
    
    response = requests.get(url).json()
    matches = response.get('data', [])
    

    return render_template('index.html', matches=matches)

if __name__ == '__main__':
    app.run(debug=True)