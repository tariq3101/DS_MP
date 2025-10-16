from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import BaggingClassifier
import joblib

class LoanModel:
    def __init__(self):
        self.base_model = DecisionTreeClassifier(random_state=42)
        self.bagging_model = BaggingClassifier(
            estimator=DecisionTreeClassifier(),
            n_estimators=50,
            random_state=42
        )
        self.is_trained = False
    
    def train(self, X_train, y_train):
        """Train both models"""
        self.base_model.fit(X_train, y_train)
        self.bagging_model.fit(X_train, y_train)
        self.is_trained = True
    
    def predict(self, X, model_type='base'):
        """Make predictions"""
        if not self.is_trained:
            raise Exception("Models not trained yet")
        
        if model_type == 'base':
            return self.base_model.predict(X)
        elif model_type == 'bagging':
            return self.bagging_model.predict(X)
        else:
            raise ValueError("model_type must be 'base' or 'bagging'")
    
    def save_models(self, base_path, bagging_path):
        """Save trained models"""
        joblib.dump(self.base_model, base_path)
        joblib.dump(self.bagging_model, bagging_path)
    
    def load_models(self, base_path, bagging_path):
        """Load trained models"""
        self.base_model = joblib.load(base_path)
        self.bagging_model = joblib.load(bagging_path)
        self.is_trained = True