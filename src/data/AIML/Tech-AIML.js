// ================================
// AI / ML TECHNICAL TEST QUESTIONS
// Total Questions: 85
// Level: Basic → Medium → Advanced
// ================================

const AIML_Technical_Test = [
  // ===== BASIC (1–30) =====
  { id: 1, question: "What does AI stand for?", answer: "Artificial Intelligence", level: "Basic" },
  { id: 2, question: "Machine Learning is a subset of which field?", answer: "Artificial Intelligence", level: "Basic" },
  { id: 3, question: "Which programming language is most commonly used for ML?", answer: "Python", level: "Basic" },
  { id: 4, question: "What type of learning uses labeled data?", answer: "Supervised Learning", level: "Basic" },
  { id: 5, question: "What type of learning uses unlabeled data?", answer: "Unsupervised Learning", level: "Basic" },
  { id: 6, question: "Which Python library is used for numerical computation?", answer: "NumPy", level: "Basic" },
  { id: 7, question: "What does CSV stand for?", answer: "Comma Separated Values", level: "Basic" },
  { id: 8, question: "What is a dataset?", answer: "Collection of related data", level: "Basic" },
  { id: 9, question: "Which algorithm is mainly used for classification?", answer: "Logistic Regression", level: "Basic" },
  { id: 10, question: "Which algorithm is mainly used for regression?", answer: "Linear Regression", level: "Basic" },
  { id: 11, question: "What is training data?", answer: "Data used to train a model", level: "Basic" },
  { id: 12, question: "What is testing data?", answer: "Data used to evaluate a model", level: "Basic" },
  { id: 13, question: "What is overfitting?", answer: "Model performs well on training but poorly on new data", level: "Basic" },
  { id: 14, question: "What is underfitting?", answer: "Model fails to capture patterns", level: "Basic" },
  { id: 15, question: "What is a feature in ML?", answer: "Input variable", level: "Basic" },
  { id: 16, question: "What is a label?", answer: "Target output variable", level: "Basic" },
  { id: 17, question: "Which library provides ML algorithms in Python?", answer: "Scikit-learn", level: "Basic" },
  { id: 18, question: "Which library is used for data manipulation?", answer: "Pandas", level: "Basic" },
  { id: 19, question: "What is data preprocessing?", answer: "Cleaning and preparing data", level: "Basic" },
  { id: 20, question: "What is normalization?", answer: "Scaling data to a common range", level: "Basic" },
  { id: 21, question: "What is accuracy?", answer: "Correct predictions divided by total predictions", level: "Basic" },
  { id: 22, question: "What is a machine learning model?", answer: "Mathematical representation of data", level: "Basic" },
  { id: 23, question: "Which model is inspired by the human brain?", answer: "Neural Network", level: "Basic" },
  { id: 24, question: "Which AI domain works with text data?", answer: "Natural Language Processing", level: "Basic" },
  { id: 25, question: "What is a chatbot?", answer: "AI-based conversational system", level: "Basic" },
  { id: 26, question: "Which AI field deals with images?", answer: "Computer Vision", level: "Basic" },
  { id: 27, question: "What does NLP stand for?", answer: "Natural Language Processing", level: "Basic" },
  { id: 28, question: "What is TensorFlow?", answer: "Machine learning framework", level: "Basic" },
  { id: 29, question: "What does KNN stand for?", answer: "K-Nearest Neighbors", level: "Basic" },
  { id: 30, question: "What type of output does classification produce?", answer: "Discrete class labels", level: "Basic" },

  // ===== MEDIUM (31–60) =====
  { id: 31, question: "Which algorithm uses decision rules?", answer: "Decision Tree", level: "Medium" },
  { id: 32, question: "What is entropy used for?", answer: "Measuring impurity in data", level: "Medium" },
  { id: 33, question: "What is cross-validation?", answer: "Technique to evaluate model performance", level: "Medium" },
  { id: 34, question: "What is bias in ML?", answer: "Error due to wrong assumptions", level: "Medium" },
  { id: 35, question: "What is variance?", answer: "Model sensitivity to training data", level: "Medium" },
  { id: 36, question: "Which algorithm works best with small datasets?", answer: "KNN", level: "Medium" },
  { id: 37, question: "What is gradient descent?", answer: "Optimization algorithm", level: "Medium" },
  { id: 38, question: "What is a loss function?", answer: "Measures prediction error", level: "Medium" },
  { id: 39, question: "What is a confusion matrix?", answer: "Table showing prediction performance", level: "Medium" },
  { id: 40, question: "What is precision?", answer: "True Positives / (True Positives + False Positives)", level: "Medium" },
  { id: 41, question: "What is recall?", answer: "True Positives / (True Positives + False Negatives)", level: "Medium" },
  { id: 42, question: "What is F1-score?", answer: "Harmonic mean of precision and recall", level: "Medium" },
  { id: 43, question: "Which algorithm is ensemble-based?", answer: "Random Forest", level: "Medium" },
  { id: 44, question: "What is bagging?", answer: "Combining multiple models to reduce variance", level: "Medium" },
  { id: 45, question: "What is boosting?", answer: "Improving weak learners sequentially", level: "Medium" },
  { id: 46, question: "What does SVM stand for?", answer: "Support Vector Machine", level: "Medium" },
  { id: 47, question: "What is hyperparameter tuning?", answer: "Optimizing model parameters", level: "Medium" },
  { id: 48, question: "What is PCA used for?", answer: "Dimensionality reduction", level: "Medium" },
  { id: 49, question: "What is clustering?", answer: "Grouping similar data points", level: "Medium" },
  { id: 50, question: "Which clustering algorithm is popular?", answer: "K-Means", level: "Medium" },
  { id: 51, question: "What is one-hot encoding?", answer: "Converting categorical values into binary", level: "Medium" },
  { id: 52, question: "What is imbalanced data?", answer: "Unequal class distribution", level: "Medium" },
  { id: 53, question: "What is ROC curve?", answer: "Graphical performance evaluation", level: "Medium" },
  { id: 54, question: "What is AUC?", answer: "Area Under Curve", level: "Medium" },
  { id: 55, question: "What is feature selection?", answer: "Choosing important features", level: "Medium" },
  { id: 56, question: "What is dropout?", answer: "Regularization technique", level: "Medium" },
  { id: 57, question: "What is backpropagation?", answer: "Training neural networks", level: "Medium" },
  { id: 58, question: "What is an epoch?", answer: "One complete training cycle", level: "Medium" },
  { id: 59, question: "What is batch size?", answer: "Samples per training iteration", level: "Medium" },
  { id: 60, question: "What is regularization?", answer: "Reducing overfitting", level: "Medium" },

  // ===== ADVANCED (61–85) =====
 {
    id: 61,
    question: "Why does a complex ML model tend to overfit the training data?",
    answer: "Because it learns noise instead of general patterns"
  },
  {
    id: 62,
    question: "Why is ReLU preferred over Sigmoid in deep neural networks?",
    answer: "It reduces vanishing gradient and speeds up training"
  },
  {
    id: 63,
    question: "What happens if the learning rate is set too high?",
    answer: "The model may diverge and not converge"
  },
  {
    id: 64,
    question: "Why is feature scaling important for gradient descent?",
    answer: "It ensures faster and stable convergence"
  },
  {
    id: 65,
    question: "Why does KNN struggle with high-dimensional data?",
    answer: "Due to the curse of dimensionality"
  },

  // ===== LOGICAL + OUTPUT BASED =====
  {
    id: 66,
    question: `
What will be the output?

import numpy as np
a = np.array([1, 2, 3])
print(a * 2)
`,
    answer: "[2 4 6]"
  },
  {
    id: 67,
    question: `
What is the output?

x = [1, 2, 3]
y = x
y.append(4)
print(x)
`,
    answer: "[1, 2, 3, 4]"
  },
  {
    id: 68,
    question: `
Predict the output:

for i in range(3):
    print(i)
`,
    answer: "0 1 2"
  },
  {
    id: 69,
    question: `
What will be printed?

import numpy as np
a = np.array([[1, 2], [3, 4]])
print(a.shape)
`,
    answer: "(2, 2)"
  },
  {
    id: 70,
    question: `
What is the output?

def func(x=[]):
    x.append(1)
    return x

print(func())
print(func())
`,
    answer: "[1] and [1, 1]"
  },

  // ===== ML + CODE LOGIC =====
  {
    id: 71,
    question: `
What does this code do?

from sklearn.preprocessing import StandardScaler
sc = StandardScaler()
`,
    answer: "Standardizes features to zero mean and unit variance"
  },
  {
    id: 72,
    question: `
What is wrong in this code?

model.fit(X_train, y_test)
`,
    answer: "Target variable should be y_train, not y_test"
  },
  {
    id: 73,
    question: `
Why is the following incorrect?

accuracy_score(y_pred, y_test)
`,
    answer: "Correct order is accuracy_score(y_test, y_pred)"
  },
  {
    id: 74,
    question: "What does axis = 1 represent in NumPy operations?",
    answer: "Row-wise operation"
  },
  {
    id: 75,
    question: "Why should data be split before normalization?",
    answer: "To prevent data leakage"
  },

  // ===== DEEP LEARNING =====
  {
    id: 76,
    question: "Why batch normalization improves deep neural networks?",
    answer: "It reduces internal covariate shift"
  },
  {
    id: 77,
    question: "Why CNNs are not suitable for sequential data?",
    answer: "They lack temporal memory"
  },
  {
    id: 78,
    question: "Why is LSTM better than vanilla RNN?",
    answer: "It captures long-term dependencies"
  },
  {
    id: 79,
    question: "Why is Softmax usually applied in the output layer?",
    answer: "It converts logits into probability distribution"
  },
  {
    id: 80,
    question: "What happens if dropout rate is too high?",
    answer: "The model will underfit"
  },

  // ===== ADVANCED + SCENARIO =====
  {
    id: 81,
    question: "Model shows high accuracy but low recall. What does it indicate?",
    answer: "The model misses many positive cases"
  },
  {
    id: 82,
    question: "Which metric is preferred for imbalanced datasets?",
    answer: "F1-score or ROC-AUC"
  },
  {
    id: 83,
    question: "Why ensemble models usually outperform single models?",
    answer: "They reduce bias and variance"
  },
  {
    id: 84,
    question: "Why is PCA applied before model training?",
    answer: "To reduce dimensionality and remove correlated features"
  },
  {
    id: 85,
    question: "Why is Explainable AI important in real-world applications?",
    answer: "For transparency, trust, and regulatory compliance"
  }
];

// Export for use
export default AIML_Technical_Test;
