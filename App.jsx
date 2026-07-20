import React, { useState } from 'react';
import Header from './components/Header';
import DigitalTwinGrid from './components/DigitalTwinGrid';
import AttackSimulationEngine from './components/AttackSimulationEngine';
import ThreatIntelMitre from './components/ThreatIntelMitre';
import AiCopilot from './components/AiCopilot';
import AutonomousRemediation from './components/AutonomousRemediation';
import ComplianceExecutive from './components/ComplianceExecutive';
import { CNI_NODES } from './data/cniData';
import { Shield, ExternalLink, Github, Award } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('twin');
  const [selectedNode, setSelectedNode] = useState(CNI_NODES[0]);
  const [selectedSector, setSelectedSector] = useState('all');
  const [defconLevel, setDefconLevel] = useState(2);
  const [targetSimNodeId, setTargetSimNodeId] = useState(null);

  const handleLaunchAttack = (nodeId) => {
    setTargetSimNodeId(nodeId);
    setDefconLevel(1);
    setActiveTab('attack-sim');
  };

  const handleContainSuccess = (nodeId) => {
    setDefconLevel(3);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-black">
      
      {/* Top Header & DEFCON Alert Banner */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        selectedSector={selectedSector}
        setSelectedSector={setSelectedSector}
        defconLevel={defconLevel}
        setDefconLevel={setDefconLevel}
      />

      {/* Main View Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === 'twin' && (
          <DigitalTwinGrid
            selectedNode={selectedNode}
            setSelectedNode={setSelectedNode}
            onLaunchAttack={handleLaunchAttack}
          />
        )}

        {activeTab === 'attack-sim' && (
          <AttackSimulationEngine
            targetNodeId={targetSimNodeId}
            onContainSuccess={handleContainSuccess}
          />
        )}

        {activeTab === 'threat-intel' && <ThreatIntelMitre />}

        {activeTab === 'ai-copilot' && <AiCopilot selectedNode={selectedNode} />}

        {activeTab === 'remediation' && (
          <AutonomousRemediation
            onPatchExecuted={() => setDefconLevel(3)}
          />
        )}

        {activeTab === 'compliance' && <ComplianceExecutive />}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-4 px-6 text-xs text-slate-500 font-mono flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="flex items-center space-x-2">
          <Shield className="w-4 h-4 text-cyan-400" />
          <span>SentinelGrid AI © 2026 | National Infrastructure Security Enclave</span>
        </div>

        <div className="flex items-center space-x-4">
          <span className="flex items-center text-cyan-400">
            <Award className="w-3.5 h-3.5 mr-1" />
            Hackathon Grand Prize Prototype Edition
          </span>
          <span className="text-slate-700">|</span>
          <span className="text-slate-400">NIST CSF 2.0 / ISO 27001 Mapped</span>
        </div>
      </footer>

    </div>
  );
}
