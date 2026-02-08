import { embed, embedMany } from 'ai';

export const generateEmbedding = async (text: string) => {
  const input = text.replace(/\n/g, ' '); // Replace newlines with spaces

  const { embedding } = await embed({
    model: 'openai/text-embedding-3-small',
    value: input,
  });
  console.log('Generated embedding:::>>', embedding);
  return embedding;
};

export const generateEmbeddings = async (texts: string[]) => {
  const inputs = texts.map((text) => text.replace(/\n/g, ' ')); // Replace newlines with spaces

  const { embeddings } = await embedMany({
    model: 'openai/text-embedding-3-small',
    values: inputs,
  });
  console.log('Generated embeddings:::>>', embeddings);
  return embeddings;
};
