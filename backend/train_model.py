import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
import pickle

# Load datasets
df_true = pd.read_csv('Dataset/True.csv')
df_fake = pd.read_csv('Dataset/Fake.csv')


# Add a new column 'label': 1 for true, 0 for fake
df_true['label'] = 1
df_fake['label'] = 0

# Combine datasets
df = pd.concat([df_true, df_fake], ignore_index=True)

# Shuffle dataset
df = df.sample(frac=1, random_state=42).reset_index(drop=True)

# Check which column has the news text, e.g., 'text' or 'title' or something else
# Adjust column name below
X = df['text']   # if your data has 'text' column; change if different
y = df['label']

# Vectorize
vectorizer = TfidfVectorizer(stop_words='english', max_df=0.7)
X_vect = vectorizer.fit_transform(X)

# Train model
model = LogisticRegression()
model.fit(X_vect, y)

# Save
with open("model.pkl", "wb") as f:
    pickle.dump(model, f)

with open("vectorizer.pkl", "wb") as f:
    pickle.dump(vectorizer, f)

print("✅ Model and vectorizer saved as model.pkl and vectorizer.pkl")
