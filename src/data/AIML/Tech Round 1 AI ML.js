// ===================================================
// ROUND 1 – REAL WORLD AI/ML TECH INTERVIEW
// Questions with 2–3 line practical answers
// Total Questions: 50
// ===================================================

const AIML_Round1_RealWorld = [

  {
    id: 1,
    question: "You receive a dataset with many missing values. What will you do first?",
    answer: "First analyze why data is missing. Then either remove rows, fill using mean/median/mode, or use model-based imputation depending on business impact."
  },
  {
    id: 2,
    question: "Your model performs well in training but poorly in production. Why?",
    answer: "This usually happens due to overfitting, data leakage, or difference between training and real-world data distributions."
  },
  {
    id: 3,
    question: "How do you detect duplicate records in real datasets?",
    answer: "By checking unique IDs, hashing rows, or comparing key columns like email, phone number, or customer ID."
  },
  {
    id: 4,
    question: "When should outliers not be removed?",
    answer: "When outliers represent valid extreme cases like fraud detection or rare medical conditions."
  },
  {
    id: 5,
    question: "How do you handle categorical features like city names?",
    answer: "Using one-hot encoding, label encoding, or target encoding based on number of categories."
  },

  {
    id: 6,
    question: "What problems arise if training and test data come from different sources?",
    answer: "The model may fail to generalize due to data distribution mismatch, leading to poor real-world performance."
  },
  {
    id: 7,
    question: "Explain data leakage with a real example.",
    answer: "Using future information like loan approval status while predicting loan default causes data leakage."
  },
  {
    id: 8,
    question: "When do you prefer normalization over standardization?",
    answer: "Normalization is preferred when data does not follow a Gaussian distribution or when using distance-based algorithms."
  },
  {
    id: 9,
    question: "How do you check data quality before training?",
    answer: "Check missing values, duplicates, outliers, inconsistent formats, and incorrect labels."
  },
  {
    id: 10,
    question: "What happens if your training data is biased?",
    answer: "The model will produce unfair or inaccurate predictions, especially for underrepresented groups."
  },

  {
    id: 11,
    question: "Which model would you use to predict house prices and why?",
    answer: "Linear Regression or tree-based models because the output is continuous and features affect price numerically."
  },
  {
    id: 12,
    question: "When is Logistic Regression preferred over Decision Trees?",
    answer: "When data is linearly separable and model interpretability is important."
  },
  {
    id: 13,
    question: "Why can a simple model outperform a complex one?",
    answer: "Simple models generalize better and reduce overfitting, especially with limited data."
  },
  {
    id: 14,
    question: "In spam detection, which error is worse?",
    answer: "False negatives are worse because spam reaching users can cause security and trust issues."
  },
  {
    id: 15,
    question: "How do you decide if a problem is regression or classification?",
    answer: "If output is continuous, it is regression; if output is categorical, it is classification."
  },

  {
    id: 16,
    question: "Accuracy is high but business results are poor. Why?",
    answer: "Accuracy may hide poor performance on minority classes or critical business cases."
  },
  {
    id: 17,
    question: "When should deep learning be avoided?",
    answer: "When dataset is small, problem is simple, or computational resources are limited."
  },
  {
    id: 18,
    question: "How do you choose evaluation metrics for real products?",
    answer: "Based on business goals such as recall for fraud detection or precision for recommendation systems."
  },
  {
    id: 19,
    question: "What factors affect model selection besides accuracy?",
    answer: "Explainability, speed, scalability, data size, and maintenance cost."
  },
  {
    id: 20,
    question: "How do you handle imbalanced datasets?",
    answer: "Using resampling, class weights, anomaly detection, or appropriate metrics like F1-score."
  },

  {
    id: 21,
    question: "Your recommendation system gives irrelevant results. What do you check?",
    answer: "Check data freshness, feature relevance, user behavior changes, and feedback signals."
  },
  {
    id: 22,
    question: "Model predictions are slow in production. What will you do?",
    answer: "Optimize model size, use caching, batch predictions, or deploy lighter models."
  },
  {
    id: 23,
    question: "Explain overfitting to a non-technical manager.",
    answer: "The model memorized training data but failed to learn general patterns, like memorizing answers instead of understanding."
  },
  {
    id: 24,
    question: "How does a model handle changing customer behavior?",
    answer: "By monitoring drift and retraining models regularly with recent data."
  },
  {
    id: 25,
    question: "How often should models be retrained?",
    answer: "Based on data change rate, business impact, and performance monitoring."
  },

  {
    id: 26,
    question: "Why does a model fail after deployment?",
    answer: "Due to data drift, environment differences, or unseen real-world scenarios."
  },
  {
    id: 27,
    question: "How do you validate a model before deployment?",
    answer: "Using cross-validation, test datasets, stress testing, and business validation."
  },
  {
    id: 28,
    question: "What if training data is very limited?",
    answer: "Use transfer learning, data augmentation, or simpler models."
  },
  {
    id: 29,
    question: "How do you reduce model complexity?",
    answer: "Remove irrelevant features, reduce layers, or apply regularization."
  },
  {
    id: 30,
    question: "Why is explainability important in banking AI?",
    answer: "Because decisions must be transparent, auditable, and legally compliant."
  },

  {
    id: 31,
    question: "Why split data before preprocessing?",
    answer: "To prevent data leakage and ensure fair evaluation."
  },
  {
    id: 32,
    question: "What happens if test data is used during training?",
    answer: "Model evaluation becomes biased and unrealistic."
  },
  {
    id: 33,
    question: "Why is feature selection important?",
    answer: "It improves model performance, reduces overfitting, and lowers computation cost."
  },
  {
    id: 34,
    question: "How do you debug a model giving random predictions?",
    answer: "Check data quality, labels, feature scaling, and training process."
  },
  {
    id: 35,
    question: "Why is accuracy alone risky?",
    answer: "It ignores class imbalance and business-critical errors."
  },

  {
    id: 36,
    question: "How do you find important features?",
    answer: "Using feature importance, SHAP values, or model coefficients."
  },
  {
    id: 37,
    question: "Why do models fail on unseen data?",
    answer: "Because of overfitting or data distribution differences."
  },
  {
    id: 38,
    question: "What do you do if performance suddenly drops?",
    answer: "Check data drift, pipeline issues, and recent data changes."
  },
  {
    id: 39,
    question: "How do you compare two ML models fairly?",
    answer: "Use same dataset, same metrics, and cross-validation."
  },
  {
    id: 40,
    question: "Why is version control important in ML?",
    answer: "To track experiments, reproduce results, and rollback models."
  },

  {
    id: 41,
    question: "What challenges arise in deploying ML models?",
    answer: "Scalability, latency, monitoring, and integration with systems."
  },
  {
    id: 42,
    question: "How do you monitor a deployed model?",
    answer: "Track accuracy, drift, latency, and prediction distribution."
  },
  {
    id: 43,
    question: "What is model drift?",
    answer: "Change in data patterns causing performance degradation."
  },
  {
    id: 44,
    question: "How do you ensure data privacy?",
    answer: "Use encryption, anonymization, and access control."
  },
  {
    id: 45,
    question: "Why is scalability important?",
    answer: "To handle increased users and data without performance loss."
  },

  {
    id: 46,
    question: "What is inference latency?",
    answer: "Time taken by a model to produce a prediction."
  },
  {
    id: 47,
    question: "How do you test an ML API?",
    answer: "By validating responses, latency, error handling, and edge cases."
  },
  {
    id: 48,
    question: "Why is logging important?",
    answer: "It helps debug issues and monitor model behavior."
  },
  {
    id: 49,
    question: "How do you handle model failure in production?",
    answer: "Use fallback logic, alerts, and rollback strategies."
  },
  {
    id: 50,
    question: "Why is ethics important in AI?",
    answer: "To ensure fairness, trust, and responsible decision-making."
  }

];

// EXPORT
export default AIML_Round1_RealWorld;
