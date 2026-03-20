from flask import Flask, request, jsonify
from flask_cors import CORS
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression

app = Flask(__name__)
CORS(app)

# Training data
texts = [
    "breaking shocking cure cancer",
    "100% guaranteed weight loss",
    "click here win money",
    "limited offer free iphone",
    "government announces policy",
    "stock market rises steadily",
    "scientists discover new method",
    "education system improves"
]

labels = [1,1,1,1,0,0,0,0]

vectorizer = TfidfVectorizer()
X = vectorizer.fit_transform(texts)

model = LogisticRegression()
model.fit(X, labels)

@app.route('/detect', methods=['POST'])
def detect():
    data = request.json
    news = data['text']

    vec = vectorizer.transform([news])
    prediction = model.predict(vec)[0]
    prob = model.predict_proba(vec)[0]
    confidence = round(max(prob) * 100, 2)

    # Smart reasons
    reasons = []

    if "100%" in news or "!!!" in news:
        reasons.append("Exaggerated or sensational claims detected")

    if "click here" in news.lower() or "win" in news.lower():
        reasons.append("Spam or clickbait pattern detected")

    if "cure" in news.lower() or "instant" in news.lower():
        reasons.append("Unrealistic promises detected")

    if len(reasons) == 0:
        reasons.append("Consistent with factual reporting style")

    # Category
    if "win" in news.lower() or "money" in news.lower():
        category = "Scam"
    elif "cancer" in news.lower() or "health" in news.lower():
        category = "Health"
    elif "government" in news.lower():
        category = "Politics"
    else:
        category = "General"

    # Result
    result = "Likely Fake" if prediction == 1 else "Likely Real"

    return jsonify({
        "result": result,
        "confidence": confidence,
        "reasons": reasons,
        "category": category
    })

if __name__ == '__main__':
    app.run(debug=True)