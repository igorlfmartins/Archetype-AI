import { GoogleGenerativeAI, SchemaType, type Schema } from '@google/generative-ai';
import { BrandDNA } from '../types';

const API_KEY = import.meta.env.VITE_GOOGLE_API_KEY || '';

if (!API_KEY) {
  console.error('Missing VITE_GOOGLE_API_KEY environment variable');
}

const genAI = new GoogleGenerativeAI(API_KEY);

// Models
const modelPro = genAI.getGenerativeModel({ model: 'gemini-1.5-pro' }); // Using 1.5-pro as stable fallback if 3-preview fails or is not available in SDK yet
// const modelPro3 = genAI.getGenerativeModel({ model: 'gemini-1.5-pro' }); // Placeholder for gemini-3-pro-preview

// Model with Tools (for Research Phase)
const modelResearch = genAI.getGenerativeModel({
  model: 'gemini-1.5-pro',
  tools: [{ googleSearchRetrieval: {} }],
});

// Model for Image Generation (Placeholder logic for now as SDK support varies)
// const modelImage = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' }); 

const brandDNASchema: Schema = {
  type: SchemaType.OBJECT,
  properties: {
    identity: {
      type: SchemaType.OBJECT,
      properties: {
        name: { type: SchemaType.STRING },
        tagline: { type: SchemaType.STRING },
        description: { type: SchemaType.STRING },
      },
      required: ['name', 'tagline', 'description'],
    },
    visuals: {
      type: SchemaType.OBJECT,
      properties: {
        palette: {
          type: SchemaType.OBJECT,
          properties: {
            primary_hex: { type: SchemaType.STRING },
            secondary_hex: { type: SchemaType.STRING },
            accent_hex: { type: SchemaType.STRING },
          },
          required: ['primary_hex', 'secondary_hex', 'accent_hex'],
        },
        typography: {
          type: SchemaType.OBJECT,
          properties: {
            header_font_name: { type: SchemaType.STRING },
            body_font_name: { type: SchemaType.STRING },
          },
          required: ['header_font_name', 'body_font_name'],
        },
        style_keywords: {
          type: SchemaType.ARRAY,
          items: { type: SchemaType.STRING },
        },
      },
      required: ['palette', 'typography', 'style_keywords'],
    },
    assets_prompts: {
      type: SchemaType.OBJECT,
      properties: {
        moodboard_prompt: { type: SchemaType.STRING },
        logo_concept: { type: SchemaType.STRING },
        typography_specimen_prompt: { type: SchemaType.STRING },
      },
      required: ['moodboard_prompt', 'logo_concept', 'typography_specimen_prompt'],
    },
    content: {
      type: SchemaType.ARRAY,
      items: {
        type: SchemaType.OBJECT,
        properties: {
          title: { type: SchemaType.STRING },
          markdown_body: { type: SchemaType.STRING },
          layout_type: { type: SchemaType.STRING, enum: ['title', 'image-left', 'image-right', 'center', 'columns'], format: 'enum' },
        },
        required: ['title', 'markdown_body', 'layout_type'],
      },
    },
  },
  required: ['identity', 'visuals', 'assets_prompts', 'content'],
};

export const geminiService = {
  async runAnalysis(
    brandName: string,
    context: string,
    onProgress: (phase: string, progress: number, message: string) => void
  ): Promise<BrandDNA> {
    try {
      // Phase 1: Diagnosis
      onProgress('diagnosis', 10, 'Deconstructing client needs & pain points...');
      const diagnosisPrompt = `
        Role: Senior Brand Analyst.
        Task: Analyze the following brand brief.
        Brand Name: ${brandName}
        Context: ${context}
        Output: A concise summary of the core problem, target audience, and market context.
      `;
      const diagnosisResult = await modelPro.generateContent(diagnosisPrompt);
      const diagnosisText = diagnosisResult.response.text();

      // Phase 2: Market Research
      onProgress('research', 35, 'Scanning global market reports & competitors...');
      const researchPrompt = `
        Role: Market Researcher.
        Task: Based on the diagnosis, identify 3 key competitors, a clear market gap, and a relevant consumer trend.
        Diagnosis: ${diagnosisText}
        Output: A research memo.
      `;
      const researchResult = await modelResearch.generateContent(researchPrompt);
      const researchText = researchResult.response.text();

      // Phase 3: Strategy
      onProgress('strategy', 60, 'Synthesizing Brand Frame & Value Map...');
      const strategyPrompt = `
        Role: Chief Strategy Officer.
        Task: Synthesize the diagnosis and research into a core brand framework (Purpose, Value Prop, Positioning).
        Diagnosis: ${diagnosisText}
        Research: ${researchText}
        Output: Strategic Framework.
      `;
      const strategyResult = await modelPro.generateContent(strategyPrompt);
      const strategyText = strategyResult.response.text();

      // Phase 4: Creative Direction & BrandDNA
      onProgress('creative', 85, 'Generating BrandDNA: The Source of Truth...');
      const creativePrompt = `
        Role: Chief Creative Officer & Brand Architect.
        Task: Create the complete BrandDNA JSON object based on the strategy.
        Strategy: ${strategyText}
        
        Requirements:
        - Generate a JSON object strictly following the schema.
        - The 'content' array must contain 5-7 slides for a Brand Book presentation.
        - Slide 1: Title Slide.
        - Slide 2: Mission/Vision.
        - Slide 3: Market Insight.
        - Slide 4: Brand Values.
        - Slide 5: Visual Identity (Palette & Type).
        - Slide 6: Brand in Action (Moodboard).
        - Use specific Google Fonts names for typography (e.g., 'Inter', 'Playfair Display', 'Roboto', 'Lato', 'Montserrat').
        - In 'markdown_body', use placeholders like [Moodboard Image] or [Logo Concept] where images should be.
      `;

      const creativeResult = await modelPro.generateContent({
        contents: [{ role: 'user', parts: [{ text: creativePrompt }] }],
        generationConfig: {
          responseMimeType: 'application/json',
          responseSchema: brandDNASchema,
        },
      });

      let brandDNA: BrandDNA = JSON.parse(creativeResult.response.text());

      // Phase 5: Asset Generation (Simulated for MVP)
      onProgress('creative', 95, 'Visualizing assets...');
      
      // We will replace placeholders with high-quality stock images from Unsplash source or similar for now
      // as image generation API requires separate handling/quotas.
      // In a full prod version, we'd call the image model here.
      
      const simulateImageGen = (prompt: string) => {
         // Use a reliable placeholder service with the prompt as text
         return `https://placehold.co/1200x800/1a1a1a/ffffff?text=${encodeURIComponent(prompt.substring(0, 20))}`;
      };

      brandDNA.content = brandDNA.content.map(slide => {
        let newBody = slide.markdown_body;
        
        // Simple regex replacement for placeholders
        newBody = newBody.replace(/\[Moodboard Image\]/g, `![Moodboard](${simulateImageGen('Moodboard')})`);
        newBody = newBody.replace(/\[Logo Concept\]/g, `![Logo](${simulateImageGen('Logo Concept')})`);
        newBody = newBody.replace(/\[Typography Specimen Image Placeholder\]/g, `![Typography](${simulateImageGen('Typography')})`);
        
        // Also inject color palette if mentioned
        if (newBody.includes('Palette')) {
           const colors = [
             brandDNA.visuals.palette.primary_hex,
             brandDNA.visuals.palette.secondary_hex,
             brandDNA.visuals.palette.accent_hex
           ].map(c => `![Color ${c}](https://placehold.co/100x100/${c.replace('#','')}/ffffff?text=${c.replace('#','')})`).join(' ');
           newBody += `\n\n${colors}`;
        }

        return { ...slide, markdown_body: newBody };
      });

      console.debug('ARCHETYPE AI :: BrandDNA Result', brandDNA);
      return brandDNA;

    } catch (error) {
      console.error('Gemini Workflow Error:', error);
      throw error;
    }
  }
};
