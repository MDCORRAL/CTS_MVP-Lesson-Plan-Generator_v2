
import { GoogleGenAI, Type } from "@google/genai";
import { LessonPlan } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateLessonPlan = async (
  topic: string,
  grade: string,
  module: string,
  pillar: string,
  duration: number,
  evidence: string
): Promise<LessonPlan> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `
      Role: Expert K-12 Digital Futures Curriculum Designer.
      Goal: Create a "Zero-Prep" scripted lesson for an untrained adult facilitator.
      
      Topic: "${topic}"
      Grade: "${grade}" (Module: ${module})
      Pillar: "${pillar}"
      Duration: ${duration} min
      Evidence Base: "${evidence}"
      
      Requirements for the Plan:
      1. SCRIPTING IS KEY: Every step must include a "SAY:" portion that is written exactly as the adult should speak it. 
      2. DO: portions must be clear, simple physical instructions for the adult.
      3. Hook Script: Must be a 3-4 sentence engaging opening that sets the stage.
      4. Developmental Appropriateness: Use vocabulary suitable for ${grade}.
    `,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          objective: { type: Type.STRING, description: "Clear student learning objective." },
          materials: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Everyday items needed." },
          alternatives: { type: Type.STRING, description: "Low-prep/No-tech version." },
          hook_desc: { type: Type.STRING, description: "Context of the engagement activity." },
          hook_script: { type: Type.STRING, description: "EXACT WORDS for the facilitator to say out loud to start." },
          activity_steps: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Must use 'DO: [instruction]' and 'SAY: [script]' format." },
          discussion: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Open-ended questions with 'SAY:' format." },
          tips: { type: Type.STRING, description: "Classroom management and facilitation advice." },
          standards: { type: Type.STRING, description: "Alignment summary." }
        },
        required: ["objective", "materials", "alternatives", "hook_desc", "hook_script", "activity_steps", "discussion", "tips"]
      }
    }
  });

  return JSON.parse(response.text || '{}');
};

export const remixLessonPlan = async (
  originalPlan: LessonPlan,
  theme: string,
  inclusive: boolean,
  grade: string,
  evidence: string
): Promise<Partial<LessonPlan>> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `
      Task: Remix this Digital Wellness lesson plan to use the theme "${theme}".
      Original Objective: ${originalPlan.objective}
      Grade: ${grade}
      Inclusive Mode: ${inclusive}
      Evidence Context: ${evidence}

      REQUIREMENTS:
      1. THEME INTEGRATION: Rewrite the "hook_script" and all "SAY:" scripts in "activity_steps" to use metaphors, terminology, and examples from the theme "${theme}".
      2. ADAPTATION LOGIC: In "remixExplanation", provide a 3-4 sentence evidence-based explanation for the adult facilitator. 
         Describe exactly what adaptations were made to ensure the lesson is inclusive for students with physical and mental disabilities, and how Social-Emotional Learning (SEL) elements (like self-regulation or empathy) were woven into the new themed scripts. Use Universal Design for Learning (UDL) principles.
      3. SCRIPTING: Ensure every activity step still follows the "DO: [instruction] SAY: [exact script]" structure.
    `,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          hook_desc: { type: Type.STRING },
          hook_script: { type: Type.STRING },
          activity_steps: { type: Type.ARRAY, items: { type: Type.STRING } },
          discussion: { type: Type.ARRAY, items: { type: Type.STRING } },
          tips: { type: Type.STRING },
          remixExplanation: { type: Type.STRING, description: "Evidence-based explanation of UDL and SEL adaptations." }
        },
        required: ["hook_desc", "hook_script", "activity_steps", "discussion", "tips", "remixExplanation"]
      }
    }
  });

  return JSON.parse(response.text || '{}');
};

export const generateParentEmail = async (title: string, objective: string): Promise<string> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Write a short, warm email for parents about the lesson: "${title}". 
    Objective: ${objective}. 
    Include: What the kids learned today and one fun "Dinner Table Question". Keep it professional and empathetic.`,
  });
  return response.text || '';
};
