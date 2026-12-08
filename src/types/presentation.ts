export type PlaybackSpeed = 1 | 1.5 | 2;

export type EvidenceClassification =
  | 'PROTOTYPE CAPABILITY'
  | 'SYNTHETIC DEMONSTRATION'
  | 'SIMULATED CONNECTOR'
  | 'ARCHITECTURAL OVERVIEW'
  | 'PROPOSED FRAMEWORK'
  | 'PROPOSED PILOT';

export interface CaptionSegment {
  startSec: number;
  endSec: number;
  text: string;
}

export interface SceneDefinition {
  id: number;
  slug: string;
  act: string;
  title: string;
  mainStatement: string;
  supportingPoints: string[];
  classification: EvidenceClassification;
  durationSeconds: number;
  narration: string;
  captions: CaptionSegment[];
  audioSrc?: string;
  principleNote?: string;
}

export type VoiceStatus = 'local-audio' | 'tts-speaking' | 'tts-ready' | 'muted' | 'unavailable';
