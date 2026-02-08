import { embed, embedMany } from 'ai';
import { openai } from '@ai-sdk/openai';

export const generateEmbedding = async (text: string) => {
  const input = text.replace(/\n/g, ' '); // Replace newlines with spaces

  const { embedding } = await embed({
    model: openai.embedding('text-embedding-3-small'),
    value: input,
  });
  console.log('Generated embedding:::>>', embedding);
  return embedding;
};

// reference: https://ai-sdk.dev/docs/ai-sdk-core/embeddings
export const generateEmbeddings = async (texts: string[]) => {
  const inputs = texts.map((text) => text.replace(/\n/g, ' ')); // Replace newlines with spaces

  const { embeddings, usage } = await embedMany({
    model: openai.embedding('text-embedding-3-small'),
    values: inputs,
  });
  console.log('Generated embeddings:::>>', embeddings);
  console.log('Embedding usage:::>>', usage);
  return embeddings;
};
