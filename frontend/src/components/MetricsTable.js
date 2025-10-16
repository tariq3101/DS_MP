import React from 'react';

const MetricsTable = ({ data }) => {
  if (!data) return <div>Loading metrics...</div>;

  return (
    <div className="metrics-table">
      <h2>Detailed Performance Metrics</h2>
      
      <div className="tables-container">
        <div className="metrics-section">
          <h3>Loan Dataset Metrics</h3>
          <table>
            <thead>
              <tr>
                <th>Metric</th>
                <th>Base DT</th>
                <th>Bagging DT</th>
                <th>Improvement</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Accuracy</td>
                <td>{(data.loan.base_dt.accuracy * 100).toFixed(2)}%</td>
                <td>{(data.loan.bagging_dt.accuracy * 100).toFixed(2)}%</td>
                <td className={data.loan.improvement.accuracy > 0 ? 'positive' : 'neutral'}>
                  {data.loan.improvement.accuracy > 0 ? '+' : ''}{(data.loan.improvement.accuracy * 100).toFixed(2)}%
                </td>
              </tr>
              <tr>
                <td>Precision</td>
                <td>{(data.loan.base_dt.precision * 100).toFixed(2)}%</td>
                <td>{(data.loan.bagging_dt.precision * 100).toFixed(2)}%</td>
                <td className={data.loan.bagging_dt.precision > data.loan.base_dt.precision ? 'positive' : 'neutral'}>
                  {data.loan.bagging_dt.precision > data.loan.base_dt.precision ? '+' : ''}{((data.loan.bagging_dt.precision - data.loan.base_dt.precision) * 100).toFixed(2)}%
                </td>
              </tr>
              <tr>
                <td>Recall</td>
                <td>{(data.loan.base_dt.recall * 100).toFixed(2)}%</td>
                <td>{(data.loan.bagging_dt.recall * 100).toFixed(2)}%</td>
                <td className={data.loan.bagging_dt.recall > data.loan.base_dt.recall ? 'positive' : 'neutral'}>
                  {data.loan.bagging_dt.recall > data.loan.base_dt.recall ? '+' : ''}{((data.loan.bagging_dt.recall - data.loan.base_dt.recall) * 100).toFixed(2)}%
                </td>
              </tr>
              <tr>
                <td>F1-Score</td>
                <td>{(data.loan.base_dt.f1_score * 100).toFixed(2)}%</td>
                <td>{(data.loan.bagging_dt.f1_score * 100).toFixed(2)}%</td>
                <td className={data.loan.bagging_dt.f1_score > data.loan.base_dt.f1_score ? 'positive' : 'neutral'}>
                  {data.loan.bagging_dt.f1_score > data.loan.base_dt.f1_score ? '+' : ''}{((data.loan.bagging_dt.f1_score - data.loan.base_dt.f1_score) * 100).toFixed(2)}%
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="metrics-section">
          <h3>CKD Dataset Metrics</h3>
          <table>
            <thead>
              <tr>
                <th>Metric</th>
                <th>Base DT</th>
                <th>Bagging DT</th>
                <th>Improvement</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Accuracy</td>
                <td>{(data.ckd.base_dt.accuracy * 100).toFixed(2)}%</td>
                <td>{(data.ckd.bagging_dt.accuracy * 100).toFixed(2)}%</td>
                <td className={data.ckd.improvement.accuracy > 0 ? 'positive' : 'neutral'}>
                  {data.ckd.improvement.accuracy > 0 ? '+' : ''}{(data.ckd.improvement.accuracy * 100).toFixed(2)}%
                </td>
              </tr>
              <tr>
                <td>Precision</td>
                <td>{(data.ckd.base_dt.precision * 100).toFixed(2)}%</td>
                <td>{(data.ckd.bagging_dt.precision * 100).toFixed(2)}%</td>
                <td className={data.ckd.bagging_dt.precision > data.ckd.base_dt.precision ? 'positive' : 'neutral'}>
                  {data.ckd.bagging_dt.precision > data.ckd.base_dt.precision ? '+' : ''}{((data.ckd.bagging_dt.precision - data.ckd.base_dt.precision) * 100).toFixed(2)}%
                </td>
              </tr>
              <tr>
                <td>Recall</td>
                <td>{(data.ckd.base_dt.recall * 100).toFixed(2)}%</td>
                <td>{(data.ckd.bagging_dt.recall * 100).toFixed(2)}%</td>
                <td className={data.ckd.bagging_dt.recall > data.ckd.base_dt.recall ? 'positive' : 'neutral'}>
                  {data.ckd.bagging_dt.recall > data.ckd.base_dt.recall ? '+' : ''}{((data.ckd.bagging_dt.recall - data.ckd.base_dt.recall) * 100).toFixed(2)}%
                </td>
              </tr>
              <tr>
                <td>F1-Score</td>
                <td>{(data.ckd.base_dt.f1_score * 100).toFixed(2)}%</td>
                <td>{(data.ckd.bagging_dt.f1_score * 100).toFixed(2)}%</td>
                <td className={data.ckd.bagging_dt.f1_score > data.ckd.base_dt.f1_score ? 'positive' : 'neutral'}>
                  {data.ckd.bagging_dt.f1_score > data.ckd.base_dt.f1_score ? '+' : ''}{((data.ckd.bagging_dt.f1_score - data.ckd.base_dt.f1_score) * 100).toFixed(2)}%
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default MetricsTable;