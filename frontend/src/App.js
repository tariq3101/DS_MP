import React, { useState, useEffect } from 'react';
import AccuracyComparison from './components/AccuracyComparison';
import DatasetInfo from './components/DatasetInfo';
import MetricsTable from './components/MetricsTable';
import CrossValidation from './components/CrossValidation';
import { modelService } from './services/api';
import './App.css';

function App() {
  const [modelData, setModelData] = useState(null);
  const [datasetInfo, setDatasetInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [comparisonResponse, datasetResponse] = await Promise.all([
        modelService.getModelComparison(),
        modelService.getDatasetInfo()
      ]);

      if (comparisonResponse.success) {
        setModelData(comparisonResponse.data);
      }

      if (datasetResponse.success) {
        setDatasetInfo(datasetResponse.data);
      }

      setError(null);
    } catch (err) {
      setError('Failed to fetch data from backend. Make sure the Flask server is running on port 5000.');
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleRetrain = async (parameters) => {
    try {
      setLoading(true);
      const response = await modelService.retrainModels(parameters);
      if (response.success) {
        setModelData(response.data);
      }
    } catch (err) {
      setError('Failed to retrain models');
      console.error('Error retraining models:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="App">
        <div className="loading">Loading model comparison data...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="App">
        <div className="error">
          <h2>Error</h2>
          <p>{error}</p>
          <button onClick={fetchData}>Retry</button>
        </div>
      </div>
    );
  }

  return (
    <div className="App">
      <header className="App-header">
        <h1>Machine Learning Model Comparison</h1>
        <p>Base Decision Tree vs Bagging Ensemble</p>
      </header>

      <main className="App-main">
        <DatasetInfo data={datasetInfo} />
        <AccuracyComparison data={modelData} />
        <MetricsTable data={modelData} />
        <CrossValidation data={modelData} />
        
        <div className="actions">
          <h3>Model Actions</h3>
          <button 
            onClick={() => handleRetrain({ n_estimators: 100, test_size: 0.3 })}
            className="retrain-btn"
          >
            Retrain with 100 Estimators
          </button>
          <button onClick={fetchData} className="refresh-btn">
            Refresh Data
          </button>
        </div>
      </main>

      <footer className="App-footer">
        <p>Model Comparison Dashboard - Built with Flask & React</p>
      </footer>
    </div>
  );
}

export default App;