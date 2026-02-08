import { cosineDistance, desc, gt, sql } from 'drizzle-orm';
import { generateEmbedding } from './embedding';
import { db, documents } from './drizzle';

//reference: https://orm.drizzle.team/docs/guides/vector-similarity-search

/**
 *
 * @param query
 * @param limit  - The maximum number of similar documents to return. Default is 5.
 * @param threshold  - The minimum cosine similarity score required for a document to be considered similar. Default is 0.8.
 * @link  https://orm.drizzle.team/docs/guides/vector-similarity-search
 */
export const searchDocs = async (
  query: string,

  limit: number = 5,
  threshold: number = 0.8,
) => {
  const embedding = await generateEmbedding(query);
  const similarity = sql<number>`1 - ${cosineDistance(documents.embedding, embedding)}`;

  const results = await db
    .select({ id: documents.id, content: documents.content, similarity })
    .from(documents)
    .where(gt(similarity, threshold))
    .orderBy(desc(similarity))
    .limit(limit);

  return results;
};
