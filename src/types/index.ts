/**
 * Core data models for the Cultural Hip Hop research publication.
 * University of Massachusetts Amherst — College of Education
 * EDUC 218: Hip Hop Nation Language and Literacy Practices (Fall 2026)
 */

export interface ResearchMethod {
  number: string;
  title: string;
  summary: string;
  contributorNote?: string;
}

export interface ResearchMetric {
  value: string;
  label: string;
  detail: string;
}

export interface ThematicSynthesisItem {
  number: string;
  title: string;
  description: string;
  evidenceConnections: string[];
}

export interface ProjectOverview {
  title: string;
  courseCode: string;
  courseTitle: string;
  course: string;
  instructor: string;
  semester: string;
  college: string;
  institution: string;
  projectType: string;
  presentationDates: {
    inClass: string;
    conference: string;
  };
  projectLabel: string;
  heroHeadline: string;
  heroSupportingTitle: string;
  heroDescription: string;
  heroComplexityNote: string;
  centralResearchQuestion: string;
  researchAtAGlance: ResearchMetric[];
  abstractSummary: string[];
  methodologyIntro: string;
  approaches: ResearchMethod[];
  recurringThemes: ThematicSynthesisItem[];
}

export interface LyricalInterpretation {
  id: string;
  theme: string;
  excerpt: string;
  analysis: string;
  significance: string;
}

export interface LiteraryTechnique {
  technique: string;
  detail: string;
}

export interface ProductionAnalysis {
  producers?: string;
  releaseDate?: string;
  openingAudio?: string;
  instrumental?: string;
  rhythmAndBeat?: string;
  vocalDelivery?: string;
  scopeNote: string;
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
  productionAnalysis: ProductionAnalysis;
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
  schoolLabel: string;
  stateLabel: string;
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

export interface ComparativeFinding {
  title: string;
  summary: string;
  detail: string;
}

export interface InterviewSectionData {
  contributor: string;
  sectionTitle: string;
  intro: string;
  completedSummary: string;
  privacyNote: string;
  questions: InterviewQuestion[];
  findings: InterviewFinding[];
  comparativeAnalysis: ComparativeFinding[];
  limitationsNote: string;
}

export interface AcademicReading {
  id: string;
  author: string;
  year: string;
  bookTitle: string;
  publisher: string;
  chapter: string;
  page?: string;
  pageVerificationFlag?: string;
  quote: string;
  quoteSpeaker: string;
  speakerAttributionNote: string;
  interpretation: string;
  connectionToProject: string[];
}

export interface CriticalPedagogyQuestion {
  number: number;
  question: string;
  response: string;
  projectLink: string;
}

export interface HipHopElementItem {
  name: string;
  coverageStatus: 'Directly studied' | 'Visual multimodal tie-in' | 'Supplemental syllabus context';
  description: string;
  relationToProject: string;
}

export interface GlobalCaseStudy {
  id: string;
  regionOrFocus: string;
  scholarship: string;
  keyConcept: string;
  summary: string;
  connectionToProject: string;
}

export interface ClassroomRecommendation {
  title: string;
  focusAreas: string[];
  description: string;
  academicSkill: string;
  projectEvidenceLink: string;
}

export interface EducationSectionData {
  contributor: string;
  sectionTitle: string;
  intro: string;
  readings: AcademicReading[];
  readingsSynthesis: {
    heading: string;
    paragraphs: string[];
  };
  criticalPedagogy: {
    heading: string;
    criticalLiteracyDef: string;
    criticalPedagogyDef: string;
    syllabusQuestions: CriticalPedagogyQuestion[];
  };
  hipHopElements: {
    heading: string;
    intro: string;
    elements: HipHopElementItem[];
  };
  globalHipHop: {
    heading: string;
    supplementalNotice: string;
    intro: string;
    caseStudies: GlobalCaseStudy[];
  };
  classroomSectionHeading: string;
  classroomApplicationsIntro: string;
  classroomRecommendations: ClassroomRecommendation[];
  pedagogicalDisclaimer: string;
}

export interface IndividualConclusion {
  contributor: string;
  statement: string;
}

export interface ResearchSynthesisData {
  sectionTitle: string;
  intro: string;
  collectiveConclusionAttributionNote: string;
  collectiveConclusionParagraphs: string[];
  synthesizedPillars: {
    label: string;
    description: string;
  }[];
  limitationsAndCaveats: string[];
  individualConclusions: IndividualConclusion[];
  closingStatement: string;
}

export interface Contributor {
  id: string;
  name: string;
  contributions: string[];
  hasConfirmedRole: boolean;
  verificationNote?: string;
}

export interface SourceReference {
  id: string;
  category: 'Primary Media' | 'Course Scholarship' | 'Group Fieldwork' | 'Supplemental Global & Syllabus' | 'AI Attribution';
  apaCitation: string;
  usedIn: string;
  url?: string;
  verificationFlag?: string;
}

export interface AiDisclosureData {
  policyReference: string;
  disclosureStatement: string;
  specificUses: string[];
  verificationStatus: string;
}
