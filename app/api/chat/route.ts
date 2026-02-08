import { streamText, UIMessage, convertToModelMessages } from 'ai';
import { anthropic } from '@ai-sdk/anthropic';
import { openai } from '@ai-sdk/openai';

// export async function POST(req: Request) {
//   try {
//     const { messages }: { messages: UIMessage[] } = await req.json();
//     console.log('messages:::>>>', messages);

//     const result = streamText({
//       model: anthropic('claude-haiku-4-5'),
//       messages: await convertToModelMessages(messages),
//     });

//     const response = result.toUIMessageStreamResponse();
//     console.log('response:::>>>', response);
//     return response;
//   } catch (error) {
//     console.log('error:::>>>', error);
//     return new Response('failed to stream chat message', { status: 500 });
//   }
// }

/*
uncomment to use OpenAI model
*/
export async function POST(req: Request) {
  try {
    const { messages }: { messages: UIMessage[] } = await req.json();

    const result = streamText({
      model: openai('gpt-5-nano'),
      messages: await convertToModelMessages(messages),
    });

    const response = result.toUIMessageStreamResponse();
    console.log('response:::>>>', response);
    return response;
  } catch (error) {
    console.log('error:::>>>', error);
    return new Response('failed to stream chat message', { status: 500 });
  }
}
