import React from 'react';
import { SceneDefinition } from '../../types/presentation';
import { SceneStage } from './SceneStage';
import { Scene01Intro } from './Scene01Intro';
import { Scene02Problem } from './Scene02Problem';
import { Scene03IntegrationLayer } from './Scene03IntegrationLayer';
import { Scene04Ingestion } from './Scene04Ingestion';
import { Scene05EntityResolution } from './Scene05EntityResolution';
import { Scene06GraphIntelligence } from './Scene06GraphIntelligence';
import { Scene07MuleChain } from './Scene07MuleChain';
import { Scene08ExplainableDossier } from './Scene08ExplainableDossier';
import { Scene09Federated } from './Scene09Federated';
import { Scene10Kumbh } from './Scene10Kumbh';
import { Scene11SecurityGovernance } from './Scene11SecurityGovernance';
import { Scene12BusinessModel } from './Scene12BusinessModel';
import { Scene13ClosingPilot } from './Scene13ClosingPilot';

interface SceneRendererProps {
  scene: SceneDefinition;
}

export const SceneRenderer: React.FC<SceneRendererProps> = ({ scene }) => {
  const renderVisual = () => {
    switch (scene.id) {
      case 1:
        return <Scene01Intro />;
      case 2:
        return <Scene02Problem />;
      case 3:
        return <Scene03IntegrationLayer />;
      case 4:
        return <Scene04Ingestion />;
      case 5:
        return <Scene05EntityResolution />;
      case 6:
        return <Scene06GraphIntelligence />;
      case 7:
        return <Scene07MuleChain />;
      case 8:
        return <Scene08ExplainableDossier />;
      case 9:
        return <Scene09Federated />;
      case 10:
        return <Scene10Kumbh />;
      case 11:
        return <Scene11SecurityGovernance />;
      case 12:
        return <Scene12BusinessModel />;
      case 13:
        return <Scene13ClosingPilot />;
      default:
        return <Scene01Intro />;
    }
  };

  return <SceneStage scene={scene}>{renderVisual()}</SceneStage>;
};
