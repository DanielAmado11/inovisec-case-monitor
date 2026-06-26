import "./index.css";

const CasePanel = ({ selectedCase, cases, onSelectCase }) => {
  if (!selectedCase) {
    return (
      <div className="panel">
        <h2>Casos registrados</h2>
        <ul className="case-list">
          {cases && cases.length > 0 ? (
            cases.map((c) => (
              <li
                key={c.id}
                className="case-list-item"
                onClick={() => onSelectCase(c)}
              >
                <i className={`case-list-dot dot-${c.status}`}></i>
                <div className="case-list-text">
                  <span className="case-list-name">{c.name}</span>
                  <span className="case-list-meta">
                    {c.city} · {c.date}
                  </span>
                </div>
              </li>
            ))
          ) : (
            <li className="case-list-empty">No hay casos registrados</li>
          )}
        </ul>
      </div>
    );
  }

  return (
    <div className="panel panel-detail">
      <button className="btn-back" onClick={() => onSelectCase(null)}>
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <polyline points="15 18 9 12 15 6" />
        </svg>
        Todos los casos
      </button>

      <div className="case-detail">
        <div className="case-detail-header">
          <h3>{selectedCase.name}</h3>
          <span className={`case-detail-status dot-${selectedCase.status}`}>
            {selectedCase.status}
          </span>
        </div>

        <div className="case-detail-meta">
          <p>
            <strong>ID:</strong> {selectedCase.id}
          </p>
          <p>
            <strong>Ciudad:</strong> {selectedCase.city}
          </p>
          <p>
            <strong>Fecha:</strong> {selectedCase.date}
          </p>
        </div>

        <p className="case-detail-description">{selectedCase.description}</p>

        {selectedCase.image && (
          <img
            src={selectedCase.image}
            alt={selectedCase.name}
            className="case-detail-image"
          />
        )}
      </div>
    </div>
  );
};

export default CasePanel;
