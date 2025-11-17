
import type { CardCategory } from './types';

export const CATEGORIES: CardCategory[] = ['Tip', 'Strategija', 'Autoritet', 'Kapija', 'Centar', 'Profil', 'Kanal'];

export const SELECTIONS: Record<CardCategory, string[]> = {
  Tip: ['Manifestator', 'Generator', 'Manifestirajući Generator', 'Projektor', 'Reflektor'],
  Strategija: ['Informisanje', 'Čekanje na odgovor', 'Informisanje i čekanje na odgovor', 'Čekanje na poziv', 'Čekanje lunarnog ciklusa'],
  Autoritet: ['Solarni Pleksus (Emocionalni)', 'Sakralni', 'Slezina', 'Ego', 'G Centar (Samo-projektovani)', 'Mentalni', 'Lunarni'],
  Kapija: Array.from({ length: 64 }, (_, i) => `${i + 1}`),
  Centar: ['Glava', 'Adžna', 'Grlo', 'G Centar', 'Srce (Ego)', 'Slezina', 'Sakral', 'Solarni Pleksus', 'Koren'],
  Profil: ['1/3', '1/4', '2/4', '2/5', '3/5', '3/6', '4/6', '4/1', '5/1', '5/2', '6/2', '6/3'],
  Kanal: [
    '1-8 Inspiracija', '2-14 Otkucaj', '3-60 Mutacija', '4-63 Logika', '5-15 Ritam', '6-59 Intimnost',
    '7-31 Alfa', '9-52 Fokus', '10-20 Buđenje', '10-34 Istraživanje', '10-57 Savršena Forma',
    '11-56 Znatiželja', '12-22 Otvorenost', '13-33 Svedok', '16-48 Talenat', '17-62 Prihvatanje',
    '18-58 Sud', '19-49 Sinteza', '20-34 Harizma', '20-57 Proboj', '21-45 Novac', '23-43 Strukturiranje',
    '24-61 Svest', '25-51 Inicijacija', '26-44 Predaja', '27-50 Očuvanje', '28-38 Borba',
    '29-46 Otkriće', '30-41 Prepoznavanje', '32-54 Transformacija', '35-36 Prolaznost',
    '37-40 Zajednica', '39-55 Emotivnost', '41-30 Mašta', '42-53 Ciklusi', '47-64 Apstrakcija'
  ],
};

export const GATE_CENTER_MAP: Record<string, string> = {
  '64': 'Glava', '61': 'Glava', '63': 'Glava',
  '47': 'Adžna', '24': 'Adžna', '4': 'Adžna', '11': 'Adžna', '43': 'Adžna', '17': 'Adžna',
  '62': 'Grlo', '23': 'Grlo', '56': 'Grlo', '35': 'Grlo', '12': 'Grlo', '45': 'Grlo', '33': 'Grlo', '8': 'Grlo', '31': 'Grlo', '20': 'Grlo', '16': 'Grlo',
  '1': 'G Centar', '13': 'G Centar', '7': 'G Centar', '2': 'G Centar', '15': 'G Centar', '46': 'G Centar', '25': 'G Centar', '10': 'G Centar',
  '51': 'Srce (Ego)', '21': 'Srce (Ego)', '26': 'Srce (Ego)', '40': 'Srce (Ego)',
  '44': 'Slezina', '50': 'Slezina', '32': 'Slezina', '57': 'Slezina', '48': 'Slezina', '18': 'Slezina', '28': 'Slezina',
  '27': 'Sakral', '42': 'Sakral', '3': 'Sakral', '9': 'Sakral', '5': 'Sakral', '34': 'Sakral', '59': 'Sakral', '29': 'Sakral',
  '6': 'Solarni Pleksus', '36': 'Solarni Pleksus', '22': 'Solarni Pleksus', '37': 'Solarni Pleksus', '55': 'Solarni Pleksus', '30': 'Solarni Pleksus', '49': 'Solarni Pleksus',
  '19': 'Koren', '39': 'Koren', '41': 'Koren', '60': 'Koren', '53': 'Koren', '52': 'Koren', '58': 'Koren', '38': 'Koren', '54': 'Koren',
};
