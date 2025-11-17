import { GoogleGenAI, Type } from "@google/genai";
import type { CardCategory, CardContent } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

function getPromptAndSchema(category: CardCategory, selection: string): { prompt: string, schema: any } {
  const baseInstruction = "Ti si stručnjak za Human Design. Kreiraj sadržaj za vizuelnu karticu. Odgovor mora biti isključivo JSON objekat koji se poklapa sa datom šemom, bez ikakvog dodatnog teksta. Sadržaj treba da bude jasan, sažet i inspirativan.";
  
  switch (category) {
    case 'Tip':
      return {
        prompt: `${baseInstruction} Tema je energetski tip: ${selection}. Objasni auru i osnovnu ulogu ovog tipa, kao i njegov ključni izazov.`,
        schema: {
          type: Type.OBJECT,
          properties: {
            naslov: { type: Type.STRING, description: 'Ime energetskog tipa' },
            opis: { type: Type.STRING, description: 'Opis aure i uloge tipa' },
            izazov: { type: Type.STRING, description: 'Ključni izazov ili "ne-sopstvo" tema ovog tipa' },
          },
          required: ['naslov', 'opis', 'izazov']
        }
      };
    case 'Strategija':
       return {
        prompt: `${baseInstruction} Tema je strategija: ${selection}. Objasni kako ova strategija funkcioniše, zašto je važna, i koji su potencijalni izazovi u njenoj primeni.`,
        schema: {
          type: Type.OBJECT,
          properties: {
            naslov: { type: Type.STRING, description: 'Ime strategije' },
            opis: { type: Type.STRING, description: 'Objašnjenje strategije i njena važnost' },
            izazov: { type: Type.STRING, description: 'Potencijalni izazovi ili poteškoće u primeni strategije' },
          },
          required: ['naslov', 'opis', 'izazov']
        }
      };
    case 'Autoritet':
      return {
        prompt: `${baseInstruction} Tema je unutrašnji autoritet: ${selection}. Objasni kako prepoznati i koristiti ovaj autoritet za donošenje odluka.`,
        schema: {
          type: Type.OBJECT,
          properties: {
            naslov: { type: Type.STRING, description: 'Ime autoriteta' },
            opis: { type: Type.STRING, description: 'Kako koristiti ovaj autoritet' },
          },
          required: ['naslov', 'opis']
        }
      };
    case 'Kapija':
      return {
        prompt: `${baseInstruction} Tema je Kapija ${selection}. Daj joj inspirativno ime, objasni njenu temu, prednosti (darove) i izazove (senke).`,
        schema: {
          type: Type.OBJECT,
          properties: {
            naslov: { type: Type.STRING, description: `Inspirativno ime za Kapiju ${selection}` },
            tema: { type: Type.STRING, description: 'Glavna tema i suština kapije' },
            prednost: { type: Type.STRING, description: 'Prednosti i darovi ove aktivacije' },
            izazov: { type: Type.STRING, description: 'Izazovi i senke ove aktivacije' },
          },
          required: ['naslov', 'tema', 'prednost', 'izazov']
        }
      };
    case 'Centar':
      return {
        prompt: `${baseInstruction} Tema je Centar: ${selection}. Objasni funkciju centra kada je definisan (obojen) i kada je nedefinisan (beo). Za oba stanja, navedi ključne prednosti (darove) i izazove (senke).`,
        schema: {
          type: Type.OBJECT,
          properties: {
            naslov: { type: Type.STRING, description: `Ime Centra: ${selection}` },
            definisano: { type: Type.STRING, description: 'Funkcija, prednosti i izazovi kada je centar definisan' },
            nedefinisano: { type: Type.STRING, description: 'Funkcija, prednosti, izazovi i mudrost kada je centar nedefinisan' },
          },
          required: ['naslov', 'definisano', 'nedefinisano']
        }
      };
    case 'Profil':
      return {
        prompt: `${baseInstruction} Tema je Profil ${selection}. Objasni ulogu i životni put ovog profila, kao i njegov ključni izazov.`,
        schema: {
          type: Type.OBJECT,
          properties: {
            naslov: { type: Type.STRING, description: `Profil ${selection}` },
            uloga: { type: Type.STRING, description: 'Uloga i životna tema ovog profila' },
            izazov: { type: Type.STRING, description: 'Ključni izazov sa kojim se ovaj profil suočava' },
          },
          required: ['naslov', 'uloga', 'izazov']
        }
      };
    case 'Kanal':
       return {
        prompt: `${baseInstruction} Tema je Kanal ${selection}. Objasni jedinstveni dar i funkciju ovog kanala, kao i njegov izazov.`,
        schema: {
          type: Type.OBJECT,
          properties: {
            naslov: { type: Type.STRING, description: `Kanal ${selection}` },
            opisKanala: { type: Type.STRING, description: 'Dar i funkcija kanala' },
            izazov: { type: Type.STRING, description: 'Izazov ovog kanala' },
          },
          required: ['naslov', 'opisKanala', 'izazov']
        }
      };
    default:
      throw new Error('Nepoznata kategorija');
  }
}

export async function generateCardContent(category: CardCategory, selection: string): Promise<CardContent> {
  const { prompt, schema } = getPromptAndSchema(category, selection);

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: schema,
    }
  });
  
  const jsonText = response.text.trim();
  const parsedContent = JSON.parse(jsonText);

  // For gates, we manually add the center info
  if (category === 'Kapija') {
      const { GATE_CENTER_MAP } = await import('../constants');
      parsedContent.centar = GATE_CENTER_MAP[selection] || 'Nepoznat Centar';
  }

  return parsedContent;
}