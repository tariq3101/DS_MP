import pandas as pd
import numpy as np
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import BaggingClassifier
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, classification_report
import joblib
import os

def load_and_preprocess_loan_data(file_path):
    """Load and preprocess loan dataset"""
    loan_data = pd.read_csv(file_path)
    loan_data = loan_data.ffill()
    loan_data_encoded = pd.get_dummies(loan_data, drop_first=True)
    
    X = loan_data_encoded.drop('loan_status', axis=1)
    y = loan_data_encoded['loan_status']
    
    return X, y

def load_and_preprocess_ckd_data(file_path):
    """Load and preprocess CKD dataset"""
    ckd_data = pd.read_csv(file_path)
    ckd_data = ckd_data.ffill()
    
    X_raw = ckd_data.drop('classification', axis=1)
    y_raw = ckd_data['classification']
    
    X = pd.get_dummies(X_raw, drop_first=True)
    y = y_raw
    
    return X, y

def train_and_evaluate_models(X, y, dataset_name):
    """Train and evaluate base DT and bagging models"""
    # Split the data
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    # Base Decision Tree
    dt_model = DecisionTreeClassifier(random_state=42)
    dt_model.fit(X_train, y_train)
    y_pred_dt = dt_model.predict(X_test)
    
    # Bagging Classifier
    bagging_model = BaggingClassifier(
        estimator=DecisionTreeClassifier(), 
        n_estimators=50, 
        random_state=42
    )
    bagging_model.fit(X_train, y_train)
    y_pred_bag = bagging_model.predict(X_test)
    
    # Calculate metrics
    dt_accuracy = accuracy_score(y_test, y_pred_dt)
    bag_accuracy = accuracy_score(y_test, y_pred_bag)
    
    # Cross-validation scores
    cv_scores_dt = cross_val_score(DecisionTreeClassifier(), X, y, cv=5)
    cv_scores_bag = cross_val_score(BaggingClassifier(estimator=DecisionTreeClassifier(), n_estimators=50), X, y, cv=5)
    
    # Additional metrics for binary classification
    if len(np.unique(y)) == 2:
        dt_precision = precision_score(y_test, y_pred_dt, average='binary')
        dt_recall = recall_score(y_test, y_pred_dt, average='binary')
        dt_f1 = f1_score(y_test, y_pred_dt, average='binary')
        
        bag_precision = precision_score(y_test, y_pred_bag, average='binary')
        bag_recall = recall_score(y_test, y_pred_bag, average='binary')
        bag_f1 = f1_score(y_test, y_pred_bag, average='binary')
    else:
        dt_precision = precision_score(y_test, y_pred_dt, average='weighted')
        dt_recall = recall_score(y_test, y_pred_dt, average='weighted')
        dt_f1 = f1_score(y_test, y_pred_dt, average='weighted')
        
        bag_precision = precision_score(y_test, y_pred_bag, average='weighted')
        bag_recall = recall_score(y_test, y_pred_bag, average='weighted')
        bag_f1 = f1_score(y_test, y_pred_bag, average='weighted')
    
    results = {
        'dataset_name': dataset_name,
        'base_dt': {
            'accuracy': float(dt_accuracy),
            'precision': float(dt_precision),
            'recall': float(dt_recall),
            'f1_score': float(dt_f1),
            'cv_scores': [float(score) for score in cv_scores_dt],
            'cv_mean': float(np.mean(cv_scores_dt)),
            'cv_std': float(np.std(cv_scores_dt))
        },
        'bagging_dt': {
            'accuracy': float(bag_accuracy),
            'precision': float(bag_precision),
            'recall': float(bag_recall),
            'f1_score': float(bag_f1),
            'cv_scores': [float(score) for score in cv_scores_bag],
            'cv_mean': float(np.mean(cv_scores_bag)),
            'cv_std': float(np.std(cv_scores_bag))
        },
        'improvement': {
            'accuracy': float(bag_accuracy - dt_accuracy),
            'stability': 'Improved' if np.std(cv_scores_bag) < np.std(cv_scores_dt) else 'Same/Worse'
        },
        'data_info': {
            'samples': X.shape[0],
            'features': X.shape[1],
            'test_size': len(y_test)
        }
    }
    
    return results

def get_model_comparison():
    """Run model comparison for both datasets"""
    loan_file = 'data/loan_data.csv'
    ckd_file = 'data/kidney_disease.csv'
    
    # Check if files exist
    if not os.path.exists(loan_file) or not os.path.exists(ckd_file):
        raise FileNotFoundError("Required data files not found")
    
    # Process loan dataset
    X_loan, y_loan = load_and_preprocess_loan_data(loan_file)
    loan_results = train_and_evaluate_models(X_loan, y_loan, 'Loan Dataset')
    
    # Process CKD dataset
    X_ckd, y_ckd = load_and_preprocess_ckd_data(ckd_file)
    ckd_results = train_and_evaluate_models(X_ckd, y_ckd, 'CKD Dataset')
    
    return {
        'loan': loan_results,
        'ckd': ckd_results,
        'overall_comparison': {
            'loan_improvement': loan_results['improvement']['accuracy'],
            'ckd_improvement': ckd_results['improvement']['accuracy'],
            'stability_loan': loan_results['improvement']['stability'],
            'stability_ckd': ckd_results['improvement']['stability']
        }
    }