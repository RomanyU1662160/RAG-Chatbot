const cleanText = (text: string) => {
  return text
    .trim()
    .split('.')
    .filter((sentence) => sentence.trim() !== '')
    .join('. ');
};

export const generateChunks = (
  text: string,
  chunkSize: number = 150,
  overlap: number = 20,
) => {
  const input = cleanText(text);
  const chunks = [];
  let start = 0;
  while (start < input.length) {
    const end = Math.min(start + chunkSize, input.length);
    chunks.push(input.slice(start, end));
    start += chunkSize - overlap; // Move the start index forward by chunkSize minus overlap
  }
  return chunks;
};
