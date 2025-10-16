import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const CrossValidation = ({ data }) => {
  if (!data) return <div>Loading cross-validation data...</div>;

  const loanCVData = data.loan.base_dt.cv_scores.map((score, index) => ({
    fold: `Fold ${index + 1}`,
    'Base DT': score * 100,
    'Bagging DT': data.loan.bagging_dt.cv_scores[index] * 100
  }));

  const ckdCVData = data.ckd.base_dt.cv_scores.map((score, index) => ({
    fold: `Fold ${index + 1}`,
    'Base DT': score * 100,
    'Bagging DT': data.ckd.bagging_dt.cv_scores[index] * 100
  }));

  return (
    <div className="cross-validation">
      <h2>Cross-Validation Performance</h2>
      
      <div className="cv-charts">
        <div className="cv-chart">
          <h3>Loan Dataset - 5-Fold CV</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={loanCVData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="fold" />
              <YAxis label={{ value: 'Accuracy (%)', angle: -90, position: 'insideLeft' }} />
              <Tooltip formatter={(value) => `${value.toFixed(2)}%`} />
              <Legend />
              <Line type="monotone" dataKey="Base DT" stroke="#8884d8" strokeWidth={2} />
              <Line type="monotone" dataKey="Bagging DT" stroke="#82ca9d" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
          <div className="cv-stats">
            <p><strong>Base DT CV:</strong> {(data.loan.base_dt.cv_mean * 100).toFixed(2)}% ± {(data.loan.base_dt.cv_std * 100).toFixed(2)}%</p>
            <p><strong>Bagging DT CV:</strong> {(data.loan.bagging_dt.cv_mean * 100).toFixed(2)}% ± {(data.loan.bagging_dt.cv_std * 100).toFixed(2)}%</p>
            <p className={data.loan.bagging_dt.cv_std < data.loan.base_dt.cv_std ? 'positive' : 'neutral'}>
              <strong>Stability:</strong> {data.loan.bagging_dt.cv_std < data.loan.base_dt.cv_std ? 'Improved' : 'Same'}
            </p>
          </div>
        </div>

        <div className="cv-chart">
          <h3>CKD Dataset - 5-Fold CV</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={ckdCVData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="fold" />
              <YAxis label={{ value: 'Accuracy (%)', angle: -90, position: 'insideLeft' }} />
              <Tooltip formatter={(value) => `${value.toFixed(2)}%`} />
              <Legend />
              <Line type="monotone" dataKey="Base DT" stroke="#8884d8" strokeWidth={2} />
              <Line type="monotone" dataKey="Bagging DT" stroke="#82ca9d" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
          <div className="cv-stats">
            <p><strong>Base DT CV:</strong> {(data.ckd.base_dt.cv_mean * 100).toFixed(2)}% ± {(data.ckd.base_dt.cv_std * 100).toFixed(2)}%</p>
            <p><strong>Bagging DT CV:</strong> {(data.ckd.bagging_dt.cv_mean * 100).toFixed(2)}% ± {(data.ckd.bagging_dt.cv_std * 100).toFixed(2)}%</p>
            <p className={data.ckd.bagging_dt.cv_std < data.ckd.base_dt.cv_std ? 'positive' : 'neutral'}>
              <strong>Stability:</strong> {data.ckd.bagging_dt.cv_std < data.ckd.base_dt.cv_std ? 'Improved' : 'Same'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CrossValidation;