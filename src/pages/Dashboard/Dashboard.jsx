import { useEffect, useState } from "react";
import { getAllCases } from "../../services/caseService";
import MapView from "./MapView";
import CasePanel from "./CasePanel";
import "./Dashboard.css";

const Dashboard = () => {
  const [cases, setCases] = useState([]);
  const [selectedCase, setSelectedCase] = useState(null);

  useEffect(() => {
    getAllCases().then((data) => {
      setCases(data);
    });
  }, []);

  const handleSelectCase = (caseData) => {
    setSelectedCase(caseData);
  };

  return (
    <div className="dashboard">
      <div className="left">
        <MapView
          cases={cases}
          onSelectCase={handleSelectCase}
          selectedCase={selectedCase}
        />
      </div>
      <div className="right">
        <CasePanel
          selectedCase={selectedCase}
          cases={cases}
          onSelectCase={handleSelectCase}
        />
      </div>
    </div>
  );
};

export default Dashboard;
