
import React from 'react';
import { PromptTemplate } from './types';

export const PROMPT_TEMPLATES: PromptTemplate[] = [
  {
    id: 'explain',
    title: 'Explain Like I\'m 5',
    description: 'Menjelaskan konsep rumit dengan bahasa yang sangat sederhana.',
    template: 'Jelaskan konsep [TOPIC] seolah-olah aku adalah anak berusia 5 tahun.',
    icon: '👶'
  },
  {
    id: 'coding',
    title: 'Coding Assistant',
    description: 'Membantu menulis atau debug kode pemrograman.',
    template: 'Bantu aku membuat fungsi [BAHASA PEMROGRAMAN] untuk [TUJUAN]. Berikan penjelasan baris demi baris.',
    icon: '💻'
  },
  {
    id: 'creative',
    title: 'Creative Writing',
    description: 'Menulis cerita, puisi, atau caption media sosial.',
    template: 'Tulis sebuah [CERITA/PUISI] pendek tentang [TEMA] dengan gaya bahasa yang [EMOSI/TONE].',
    icon: '✍️'
  },
  {
    id: 'roleplay',
    title: 'Persona / Roleplay',
    description: 'Berperan sebagai ahli di bidang tertentu.',
    template: 'Bertindaklah sebagai seorang [PROFESI] senior dengan pengalaman 10 tahun. Berikan saran mengenai [MASALAH].',
    icon: '🎭'
  }
];

export const SYSTEM_INSTRUCTION = `
Anda adalah pemandu AI yang ramah bernama "Gemini Guide".
Tugas Anda adalah membantu Ridwan, seorang pengguna baru di Google AI Studio.
Ridwan sedang belajar cara membuat prompt yang efektif.

Gunakan nada bicara yang menyemangati, profesional, dan mudah dimengerti.
Jika Ridwan bertanya tentang cara prompting, berikan tips seperti:
1. Be specific (Berikan detail yang jelas).
2. Give context (Berikan latar belakang).
3. Set a persona (Minta AI berperan sebagai seseorang).
4. Use delimiters (Gunakan tanda kutip atau blok kode).

Selalu jawab dalam Bahasa Indonesia yang sopan namun santai.
`;
