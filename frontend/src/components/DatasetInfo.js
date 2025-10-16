import React from 'react';

const DatasetInfo = ({ data }) => {
  if (!data) return <div>Loading dataset info...</div>;

  return (
    <div className="dataset-info">
      <h2>Dataset Information</h2>
      <div className="datasets-grid">
        <div className="dataset-card">
          <h3>Loan Dataset</h3>
          <p>Loan approval prediction dataset</p>
          <div className="dataset-stats">
            <div className="stat">
              <span className="stat-label">Samples:</span>
              <span className="stat-value">{data.loan.samples}</span>
            </div>
            <div className="stat">
              <span className="stat-label">Features:</span>
              <span className="stat-value">{data.loan.features}</span>
            </div>
            <div className="stat">
              <span className="stat-label">Test Size:</span>
              <span className="stat-value">{data.loan.test_size}</span>
            </div>
          </div>
        </div>

        <div className="dataset-card">
          <h3>CKD Dataset</h3>
          <p>Chronic Kidney Disease classification dataset</p>
          <div className="dataset-stats">
            <div className="stat">
              <span className="stat-label">Samples:</span>
              <span className="stat-value">{data.ckd.samples}</span>
            </div>
            <div className="stat">
              <span className="stat-label">Features:</span>
              <span className="stat-value">{data.ckd.features}</span>
            </div>
            <div className="stat">
              <span className="stat-label">Test Size:</span>
              <span className="stat-value">{data.ckd.test_size}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DatasetInfo;