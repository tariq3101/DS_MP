import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const AccuracyComparison = ({ data }) => {
  if (!data) return <div>Loading data...</div>;

  const chartData = [
    {
      name: 'Loan Dataset',
      'Base DT': data.loan.base_dt.accuracy * 100,
      'Bagging DT': data.loan.bagging_dt.accuracy * 100,
      improvement: (data.loan.bagging_dt.accuracy - data.loan.base_dt.accuracy) * 100
    },
    {
      name: 'CKD Dataset',
      'Base DT': data.ckd.base_dt.accuracy * 100,
      'Bagging DT': data.ckd.bagging_dt.accuracy * 100,
      improvement: (data.ckd.bagging_dt.accuracy - data.ckd.base_dt.accuracy) * 100
    }
  ];

  return (
    <div className="accuracy-comparison">
      <h2>Model Accuracy Comparison</h2>
      <div className="chart-container">
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis label={{ value: 'Accuracy (%)', angle: -90, position: 'insideLeft' }} />
            <Tooltip formatter={(value) => `${value.toFixed(2)}%`} />
            <Legend />
            <Bar dataKey="Base DT" fill="#8884d8" name="Base Decision Tree" />
            <Bar dataKey="Bagging DT" fill="#82ca9d" name="Bagging Decision Tree" />
          </BarChart>
        </ResponsiveContainer>
      </div>
      
      <div className="improvement-stats">
        <h3>Improvement Analysis</h3>
        <div className="stats-grid">
          <div className="stat-card">
            <h4>Loan Dataset</h4>
            <p className={`improvement ${data.loan.improvement.accuracy > 0 ? 'positive' : 'neutral'}`}>
              {data.loan.improvement.accuracy > 0 ? '+' : ''}{(data.loan.improvement.accuracy * 100).toFixed(2)}%
            </p>
            <p>Accuracy Improvement</p>
          </div>
          <div className="stat-card">
            <h4>CKD Dataset</h4>
            <p className={`improvement ${data.ckd.improvement.accuracy > 0 ? 'positive' : 'neutral'}`}>
              {data.ckd.improvement.accuracy > 0 ? '+' : ''}{(data.ckd.improvement.accuracy * 100).toFixed(2)}%
            </p>
            <p>Accuracy Change</p>
          </div>
          <div className="stat-card">
            <h4>Stability (Loan)</h4>
            <p className={`stability ${data.loan.improvement.stability === 'Improved' ? 'improved' : 'neutral'}`}>
              {data.loan.improvement.stability}
            </p>
            <p>CV Standard Deviation</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccuracyComparison;