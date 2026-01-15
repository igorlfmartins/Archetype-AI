export interface BrandIdentity {
  name: string;
  tagline: string;
  description: string;
}

export interface BrandVisuals {
  palette: {
    primary_hex: string;
    secondary_hex: string;
    accent_hex: string;
  };
  typography: {
    header_font_name: string;
    body_font_name: string;
  };
  style_keywords: string[];
}

export interface AssetsPrompts {
  moodboard_prompt: string;
  logo_concept: string;
  typography_specimen_prompt: string;
}

export interface SlideContent {
  title: string;
  markdown_body: string;
  layout_type: 'title' | 'image-left' | 'image-right' | 'center' | 'columns';
}

export interface BrandDNA {
  identity: BrandIdentity;
  visuals: BrandVisuals;
  assets_prompts: AssetsPrompts;
  content: SlideContent[];
}

export type WorkflowPhase = 'idle' | 'diagnosis' | 'research' | 'strategy' | 'creative' | 'complete';

export interface AppState {
  brandName: string;
  context: string;
  workflowPhase: WorkflowPhase;
  progress: number;
  statusMessage: string;
  brandDNA: BrandDNA | null;
  
  setBrandName: (name: string) => void;
  setContext: (context: string) => void;
  setWorkflowPhase: (phase: WorkflowPhase) => void;
  setProgress: (progress: number) => void;
  setStatusMessage: (message: string) => void;
  setBrandDNA: (dna: BrandDNA) => void;
  reset: () => void;
}
