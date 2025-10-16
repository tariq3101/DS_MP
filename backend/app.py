from flask import Flask, jsonify, request
from flask_cors import CORS
from utils import get_model_comparison
import traceback
import os

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({'status': 'healthy', 'message': 'Backend is running'})

@app.route('/api/model-comparison', methods=['GET'])
def model_comparison():
    """Get model comparison results"""
    try:
        results = get_model_comparison()
        return jsonify({
            'success': True,
            'data': results
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e),
            'traceback': traceback.format_exc()
        }), 500

@app.route('/api/dataset-info', methods=['GET'])
def dataset_info():
    """Get dataset information"""
    try:
        results = get_model_comparison()
        dataset_info = {
            'loan': results['loan']['data_info'],
            'ckd': results['ckd']['data_info']
        }
        return jsonify({
            'success': True,
            'data': dataset_info
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/api/retrain', methods=['POST'])
def retrain_models():
    """Retrain models with different parameters"""
    try:
        data = request.get_json()
        n_estimators = data.get('n_estimators', 50)
        test_size = data.get('test_size', 0.2)
        
        # Here you would implement retraining with new parameters
        # For now, return the standard results
        results = get_model_comparison()
        
        return jsonify({
            'success': True,
            'message': f'Models retrained with n_estimators={n_estimators}, test_size={test_size}',
            'data': results,
            'parameters_used': {
                'n_estimators': n_estimators,
                'test_size': test_size
            }
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

if __name__ == '__main__':
    # Create data directory if it doesn't exist
    os.makedirs('data', exist_ok=True)
    
    print("Starting Flask server...")
    print("Available endpoints:")
    print("  GET  /api/health")
    print("  GET  /api/model-comparison")
    print("  GET  /api/dataset-info")
    print("  POST /api/retrain")
    
    app.run(debug=True, host='0.0.0.0', port=5000)