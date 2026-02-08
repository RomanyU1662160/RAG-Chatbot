'use server';

import { chunkText } from '@/lib/chunking';
import { db, documents } from '@/lib/drizzle';
import { generateEmbeddings } from '@/lib/embedding';
import pdf from 'pdf-parse-new';

export type ProcessPDFResult = {
  success: boolean;
  error?: string;
};

/**
 * asynchronous server-side function that takes a `FormData` object as input, which contains an uploaded PDF file.
 * The function performs several operations:
 ** get the PDF file from the form data,
 ** extract text from the uploaded PDF,
 ** split it into chunks,
 ** generate embeddings for each chunk,
 ** store the results in the Neon database using Drizzle ORM.
 * @param data - A `FormData` object containing the uploaded PDF file under the key 'pdf'. This data is typically sent from a client-side form submission.
 * @returns - a `ProcessPDFResult` object indicating the success or failure of the operation, along with any error messages if applicable.
 */
export async function processPDF(data: FormData): Promise<ProcessPDFResult> {
  try {
    // Get the uploaded PDF file from the form data
    const pdfFile = data.get('pdf') as File;

    //  load the PDF file as an ArrayBuffer, convert it to a Buffer, and then extract the text content using the pdf-parse library. If no text is found, return an error message.
    const bytes = await pdfFile.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const pdfData = await pdf(buffer);

    if (!pdfData.text || pdfData.text.trim() === '') {
      return { success: false, error: 'No text found in PDF' };
    }
    const text = pdfData.text;

    console.log('Extracted text from PDF:::>>', text);

    // The extracted text is then passed to the `chunkText` function to split it into smaller chunks,
    //  and the resulting chunks are used to generate embeddings using the `generateEmbeddings` function.
    const chunks = await chunkText(text);
    const embeddings = await generateEmbeddings(chunks);

    // Create an array of records to be inserted into the database, where each record consists of a text chunk and its corresponding embedding.
    const records = chunks.map((chunk, index) => {
      return {
        content: chunk,
        embedding: embeddings[index],
      };
    });
    // Insert the records into the database using Drizzle ORM, and return a success message if the operation is successful.
    await db.insert(documents).values(records);
    console.log('Records inserted successfully:::>>', records.length);

    return { success: true };
  } catch (error) {
    console.log('error:::>>>', error);
    return { success: false, error: 'Failed to process PDF' };
  }
}
