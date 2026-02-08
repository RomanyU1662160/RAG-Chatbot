import { RecursiveCharacterTextSplitter } from '@langchain/textsplitters';
import { PDFLoader } from '@langchain/community/document_loaders/fs/pdf';

const textSplitter = new RecursiveCharacterTextSplitter({
  chunkSize: 150, //  each chunk will have approximately 150 characters
  chunkOverlap: 20, //  each chunk will overlap with the previous one by 20 characters
  separators: ['. ', '\n', '\n\n', ' ', ''], // split on sentences, then newlines,  then paragraphs, then spaces, and finally characters if necessary
});

/**
 * The `chunkText` function takes a string of text as input and uses the `RecursiveCharacterTextSplitter` from the Langchain library to split the text into smaller chunks.
 * Each chunk will have approximately 150 characters, with an overlap of 20 characters between consecutive chunks to maintain context.
 * The function returns an array of text chunks that can be used for further processing, such as generating embeddings or storing in a vector database.
 * @param text - The input text to be chunked into smaller pieces.
 * @return An array of text chunks generated from the input text, ready for embedding generation or other downstream tasks.
 * @link https://docs.langchain.com/oss/javascript/integrations/splitters/recursive_text_splitter
 */
export async function chunkText(text: string): Promise<string[]> {
  const chunks = await textSplitter.splitText(text);
  console.log('chunks:::>>>', chunks);
  return chunks;
}

// reference: https://docs.langchain.com/oss/javascript/integrations/document_loaders/index

/**
 * Loads a PDF file from the specified file path, extracts its text content, and then splits that text into manageable chunks using the `chunkText` function.
 * The resulting array of text chunks is returned for further processing, such as embedding generation or storage in a vector database.
 * @param filePath - The path to the PDF file to be loaded and chunked.
 * @returns an array of text chunks extracted from the PDF file, ready for embedding generation or other downstream tasks.
 * @throws Will throw an error if the PDF file cannot be loaded or processed.
 * @link https://docs.langchain.com/oss/javascript/integrations/document_loaders/index
 */
export const LoadAndChunkPDF = async (filePath: string): Promise<string[]> => {
  const loader = new PDFLoader(filePath);
  const docs = await loader.load();
  const text = docs.map((doc) => doc.pageContent).join('\n');
  console.log('Extracted text from PDF:::>>', text);
  const chunks = await chunkText(text);
  console.log('Generated chunks:::>>', chunks);
  return chunks;
};
