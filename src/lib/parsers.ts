import type { Medication } from "@/lib/types";

export function parseMedicationSchedule(scheduleString: string): Medication[] {
  if (!scheduleString) return [];
  
  const lines = scheduleString.split('\n').filter(line => line.trim() !== '' && !line.startsWith('|--'));
  const medications: Medication[] = [];
  
  // Try to find a header and ignore it.
  const headerIndex = lines.findIndex(line => 
    line.toLowerCase().includes('medication') && 
    line.toLowerCase().includes('dosage') && 
    line.toLowerCase().includes('time')
  );

  const contentLines = headerIndex !== -1 ? lines.slice(headerIndex + 1) : lines;

  for (const line of contentLines) {
    const cleanedLine = line.replace(/^\||\|$/g, '').trim();
    const parts = cleanedLine.split('|').map(part => part.trim());
    
    if (parts.length >= 3) {
      const timeMatch = parts[2].match(/\d{1,2}:\d{2}/);
      const time = timeMatch ? timeMatch[0] : "00:00";

      medications.push({
        id: `${parts[0]}-${Date.now()}-${Math.random()}`,
        name: parts[0] || 'Unknown Medication',
        dosage: parts[1] || 'Unknown Dosage',
        time: time,
        taken: false,
      });
    }
  }
  
  return medications;
}
