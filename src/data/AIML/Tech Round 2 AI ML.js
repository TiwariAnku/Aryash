// ===================================================
// ROUND 2 – CODING INTERVIEW QUESTIONS (AI / ML)
// Focus: Logic + Coding + Real-World ML
// Total Questions: 25
// ===================================================

const ROUND2_AIML_CODING = [

  {
    id: 1,
    question: "Write a function to normalize a list of numbers between 0 and 1.",
    solution: `
def normalize(data):
    min_val = min(data)
    max_val = max(data)
    return [(x - min_val) / (max_val - min_val) for x in data]
`,
    explanation: "Normalization scales values to a fixed range. It improves gradient descent performance and ensures features contribute equally. This is commonly used before ML model training."
  },

  {
    id: 2,
    question: "Write code to remove duplicate records from a dataset.",
    solution: `
data = [1,2,2,3,4,4,5]
unique_data = list(set(data))
`,
    explanation: "Duplicate data can bias model training. Removing duplicates ensures clean and reliable data. Set removes duplicates but may change order."
  },

  {
    id: 3,
    question: "Write a function to calculate accuracy given y_true and y_pred.",
    solution: `
def accuracy(y_true, y_pred):
    correct = sum(1 for a,b in zip(y_true, y_pred) if a == b)
    return correct / len(y_true)
`,
    explanation: "Accuracy measures overall correctness. It is simple but not reliable for imbalanced datasets. Used mostly in early evaluation."
  },

  {
    id: 4,
    question: "Write code to split data into train and test sets.",
    solution: `
from sklearn.model_selection import train_test_split
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)
`,
    explanation: "Train-test split ensures unbiased evaluation. Test data should never be seen during training to avoid data leakage."
  },

  {
    id: 5,
    question: "Write a function to detect missing values in a dataset.",
    solution: `
import pandas as pd
df.isnull().sum()
`,
    explanation: "Missing values reduce model performance. Detecting them early allows imputation or removal. Pandas provides efficient utilities."
  },

  // ===== LOGIC + ML CODING =====
  {
    id: 6,
    question: "Why should scaling be done after train-test split? Write short code.",
    solution: `
from sklearn.preprocessing import StandardScaler
scaler = StandardScaler()
X_train = scaler.fit_transform(X_train)
X_test = scaler.transform(X_test)
`,
    explanation: "Scaling before splitting causes data leakage. The scaler must learn only from training data. Test data should remain unseen."
  },

  {
    id: 7,
    question: "Write code to find feature importance from a Random Forest model.",
    solution: `
model = RandomForestClassifier()
model.fit(X, y)
model.feature_importances_
`,
    explanation: "Feature importance helps understand which inputs influence predictions most. It improves interpretability and feature selection."
  },

  {
    id: 8,
    question: "Write a function to handle imbalanced data using class weights.",
    solution: `
from sklearn.linear_model import LogisticRegression
model = LogisticRegression(class_weight='balanced')
`,
    explanation: "Class imbalance biases predictions. Balanced weights penalize minority class errors more. This improves recall."
  },

  {
    id: 9,
    question: "Write code to calculate precision and recall.",
    solution: `
from sklearn.metrics import precision_score, recall_score
precision_score(y_true, y_pred)
recall_score(y_true, y_pred)
`,
    explanation: "Precision measures correctness of positive predictions. Recall measures coverage of actual positives. Both are critical in real systems."
  },

  {
    id: 10,
    question: "Write code to apply PCA and reduce features to 2 dimensions.",
    solution: `
from sklearn.decomposition import PCA
pca = PCA(n_components=2)
X_reduced = pca.fit_transform(X)
`,
    explanation: "PCA reduces dimensionality and noise. It helps visualization and speeds up training. Used when features are correlated."
  },

  // ===== SCENARIO + CODING =====
  {
    id: 11,
    question: "Your model is overfitting. Write code to add regularization.",
    solution: `
from sklearn.linear_model import Ridge
model = Ridge(alpha=1.0)
`,
    explanation: "Regularization penalizes large weights. It reduces model complexity and improves generalization on unseen data."
  },

  {
    id: 12,
    question: "Write code to evaluate model using cross-validation.",
    solution: `
from sklearn.model_selection import cross_val_score
scores = cross_val_score(model, X, y, cv=5)
`,
    explanation: "Cross-validation provides robust evaluation. It reduces dependency on a single train-test split."
  },

  {
    id: 13,
    question: "Write code to save and load a trained ML model.",
    solution: `
import joblib
joblib.dump(model, 'model.pkl')
model = joblib.load('model.pkl')
`,
    explanation: "Model persistence is required for deployment. It avoids retraining every time and saves compute resources."
  },

  {
    id: 14,
    question: "Write a function to calculate mean squared error.",
    solution: `
def mse(y_true, y_pred):
    return sum((a-b)**2 for a,b in zip(y_true, y_pred)) / len(y_true)
`,
    explanation: "MSE penalizes large errors heavily. Commonly used in regression problems like price prediction."
  },

  {
    id: 15,
    question: "Write code to monitor model performance drift.",
    solution: `
Compare current prediction metrics with baseline metrics over time
`,
    explanation: "Performance drift indicates changing data patterns. Continuous monitoring ensures model reliability in production."
  },

  // ===== ADVANCED THINKING =====
  {
    id: 16,
    question: "Why should inference code be separated from training code?",
    solution: "Conceptual",
    explanation: "Training is resource-heavy while inference must be fast. Separation improves scalability, maintainability, and system stability."
  },

  {
    id: 17,
    question: "How would you optimize a slow ML API?",
    solution: "Conceptual",
    explanation: "Use model compression, caching, batch predictions, and hardware acceleration. Reduce model complexity if required."
  },

  {
    id: 18,
    question: "Write pseudo-code to implement early stopping.",
    solution: `
Stop training if validation loss increases for N epochs
`,
    explanation: "Early stopping prevents overfitting. It stops training when performance stops improving on validation data."
  },

  {
    id: 19,
    question: "How do you ensure reproducibility in ML experiments?",
    solution: "Set random seeds",
    explanation: "Reproducibility ensures consistent results. Fixing random seeds helps debugging and collaboration."
  },

  {
    id: 20,
    question: "Why should ML models be versioned?",
    solution: "Conceptual",
    explanation: "Versioning allows rollback, comparison, and auditability. It is critical in production ML systems."
  },

  // ===== FINAL CHALLENGE =====
  {
    id: 21,
    question: "Design a basic ML pipeline (steps only).",
    solution: "Data → Preprocessing → Feature Engineering → Training → Evaluation → Deployment",
    explanation: "A pipeline ensures structured workflow. Each step reduces risk and improves maintainability."
  },

  {
    id: 22,
    question: "Why should business metrics guide model evaluation?",
    solution: "Conceptual",
    explanation: "Technical metrics may not reflect real-world impact. Business alignment ensures value delivery."
  },

  {
    id: 23,
    question: "How would you explain model failure to non-technical stakeholders?",
    solution: "Conceptual",
    explanation: "Use simple analogies and business impact. Avoid technical jargon and focus on outcomes."
  },

  {
    id: 24,
    question: "What is the risk of deploying a black-box model?",
    solution: "Conceptual",
    explanation: "Lack of transparency reduces trust. It can violate regulations and cause ethical issues."
  },

  {
    id: 25,
    question: "What would you do if your ML model makes a critical wrong decision?",
    solution: "Conceptual",
    explanation: "Investigate root cause, roll back model, apply safeguards, and improve monitoring."
  }

];

// EXPORT
export default ROUND2_AIML_CODING;
