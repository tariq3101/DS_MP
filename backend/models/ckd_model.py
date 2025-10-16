import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.ensemble import RandomForestClassifier, BaggingClassifier
from sklearn.tree import DecisionTreeClassifier
from sklearn.preprocessing import LabelEncoder, StandardScaler
from sklearn.impute import SimpleImputer
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix
import warnings
warnings.filterwarnings('ignore')

def load_and_preprocess_kidney_data():
    """Load and properly preprocess kidney disease data"""
    df = pd.read_csv('../data/kidney_disease.csv')
    
    # Create target variable
    df['target'] = df['classification'].map({'ckd': 1, 'notckd': 0})
    
    # FIX: Remove problematic columns that cause data leakage
    columns_to_drop = ['id', 'classification', 'condition']  # Remove 'condition'
    df_clean = df.drop(columns=columns_to_drop, errors='ignore')
    
    # Handle categorical variables
    categorical_cols = ['rbc', 'pc', 'pcc', 'ba', 'htn', 'dm', 'cad', 'appet', 'pe', 'ane']
    numerical_cols = ['age', 'bp', 'sg', 'al', 'su', 'bgr', 'bu', 'sc', 'sod', 'pot', 'hemo', 'pcv', 'wc', 'rc']
    
    # Preprocess categorical columns
    for col in categorical_cols:
        if col in df_clean.columns:
            if df_clean[col].isna().any():
                mode_val = df_clean[col].mode()[0] if not df_clean[col].mode().empty else 'unknown'
                df_clean[col].fillna(mode_val, inplace=True)
            df_clean[col] = df_clean[col].astype('category').cat.codes
    
    # Preprocess numerical columns
    for col in numerical_cols:
        if col in df_clean.columns:
            if df_clean[col].isna().any():
                median_val = df_clean[col].median()
                df_clean[col].fillna(median_val, inplace=True)
    
    # Remove any remaining rows with missing target
    df_clean = df_clean[df['target'].notna()]
    targets = df.loc[df_clean.index, 'target']
    
    return df_clean, targets

def evaluate_kidney_models():
    """Evaluate multiple models on kidney disease data"""
    print("=== Kidney Disease Model Evaluation ===\n")
    
    # Load and preprocess data
    X, y = load_and_preprocess_kidney_data()
    
    # Split data
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)
    
    # Scale features
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)
    
    # Models to evaluate
    models = {
        'Decision Tree': DecisionTreeClassifier(random_state=42, max_depth=5),
        'Random Forest': RandomForestClassifier(random_state=42, n_estimators=100),
        'Bagging (DT)': BaggingClassifier(
            DecisionTreeClassifier(random_state=42, max_depth=5),
            n_estimators=50,
            random_state=42
        )
    }
    
    results = {}
    
    for name, model in models.items():
        print(f"--- {name} ---")
        
        if 'Bagging' in name:
            model.fit(X_train_scaled, y_train)
            y_pred = model.predict(X_test_scaled)
        else:
            model.fit(X_train_scaled, y_train)
            y_pred = model.predict(X_test_scaled)
        
        accuracy = accuracy_score(y_test, y_pred)
        
        # Cross-validation
        cv_scores = cross_val_score(model, X_train_scaled, y_train, cv=5)
        
        print(f"Test Accuracy: {accuracy:.4f}")
        print(f"Cross-val Accuracy: {cv_scores.mean():.4f} (+/- {cv_scores.std() * 2:.4f})")
        print(f"Confusion Matrix:\n{confusion_matrix(y_test, y_pred)}")
        print()
        
        results[name] = {
            'accuracy': accuracy,
            'cv_mean': cv_scores.mean(),
            'cv_std': cv_scores.std()
        }
    
    return results

if __name__ == "__main__":
    results = evaluate_kidney_models()
    
    print("=== SUMMARY ===")
    for model, metrics in results.items():
        print(f"{model}: Test Acc={metrics['accuracy']:.4f}, CV Acc={metrics['cv_mean']:.4f}")