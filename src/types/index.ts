/**
 * Core data models for the Cultural Hip Hop research publication.
 * University of Massachusetts Amherst — Hip Hop Nation and Literacy (EDUC 218).
 */

export interface ResearchMethod {
  number: string;
  title: string;
  summary: string;
  contributorNote?: string;
}

export interface ProjectOverview {
  title: string;
  course: string;
  institution: string;
  projectLabel: string;
  heroHeadline: string;
  heroSupportingTitle: string;
  heroDescription: string;
  centralResearchQuestion: string;
  abstractSummary: string[];
  methodologyIntro: string;
  approaches: ResearchMethod[];
  recurringThemes: {
    title: string;
    description: string;
  }[];
}

export interface LyricalInterpretation {
  id: string;
  theme: string;
  excerpt: string;
  analysis: string;
}

export interface LiteraryTechnique {
  technique: string;
  detail: string;
}

export interface ProductionAnalysis {
  instrumental?: string;
  rhythmAndBeat?: string;
  vocalDelivery?: string;
  productionNotes?: string;
}

export interface SongAnalysis {
  id: string;
  contributor: string;
  title: string;
  artist: string;
  releaseYear: number;
  youtubeUrl: string;
  youtubeId: string;
  editorialHeadline: string;
  introduction: string;
  overallMessage: string[];
  lyricalInterpretations: LyricalInterpretation[];
  literaryTechniques: LiteraryTechnique[];
  complexitiesOfHipHop: {
    summary: string;
    points: string[];
  };
  productionAnalysis?: ProductionAnalysis;
  culturalAndPoliticalSignificance: string[];
  educationalSignificance: string[];
  sourceNote: string;
}

export interface VisualFrame {
  id: string;
  imageNumber: number;
  title: string;
  themeGroup:
    | 'Solidarity and identity'
    | 'Community activism'
    | 'Authority and resistance'
    | 'Civic participation and public memory'
    | 'Historical and generational connections';
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  analysisPoints: string[];
  sourceAttribution: string;
  timestamp?: string;
}

export interface VisualGroup {
  id: string;
  title: string;
  subtitle: string;
  layoutHint: 'paired-lead' | 'alternating' | 'contrast' | 'memory-pair' | 'generational';
  imageNumbers: number[];
}

export interface VisualEssay {
  contributor: string;
  sectionTitle: string;
  intro: string;
  youtubeId: string;
  youtubeUrl: string;
  videoCaption: string;
  groups: VisualGroup[];
  frames: VisualFrame[];
  cinematography: {
    heading: string;
    intro: string;
    techniques: {
      aspect: string;
      observation: string;
    }[];
    multimodalLiteracy: {
      heading: string;
      body: string[];
    };
  };
}

export interface InterviewQuestion {
  id: string;
  number: number;
  question: string;
  inquiryFocus: string;
}

export interface InterviewFinding {
  id: string;
  participantIdentifier: string;
  responses: {
    questionId: string;
    response: string;
  }[];
  selectedQuotes?: string[];
  audioRecording?: {
    url: string;
    authorized: boolean;
    caption?: string;
  };
  interpretation: string;
}

export interface InterviewSectionData {
  contributor: string;
  sectionTitle: string;
  intro: string;
  statusNote: string;
  questions: InterviewQuestion[];
  findings: InterviewFinding[];
}

export interface AcademicReading {
  id: string;
  author: string;
  bookTitle: string;
  chapter: string;
  page?: string;
  quote: string;
  quoteSpeaker: string;
  speakerAttributionNote: string;
  interpretation: string;
  connectionToProject: string[];
}

export interface ClassroomApplication {
  subject: string;
  focusAreas: string[];
  description: string;
}

export interface EducationSectionData {
  contributor: string;
  sectionTitle: string;
  intro: string;
  readings: AcademicReading[];
  classroomApplicationsIntro: string;
  classroomApplications: ClassroomApplication[];
  pedagogicalDisclaimer: string;
}

export interface IndividualConclusion {
  contributor: string;
  statement: string;
}

export interface ResearchSynthesisData {
  sectionTitle: string;
  intro: string;
  preliminaryFindings: {
    label: string;
    description: string;
  }[];
  ongoingNote: string;
  individualConclusions: IndividualConclusion[];
  closingStatement: string;
}

export interface Contributor {
  id: string;
  name: string;
  contributions: string[];
  hasConfirmedRole: boolean;
}

export interface SourceReference {
  id: string;
  title: string;
  creatorOrAuthor: string;
  context: string;
  url?: string;
  usedIn: string;
}
