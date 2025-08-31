import { ChatOpenAI } from "@langchain/openai";
import { PromptTemplate } from "@langchain/core/prompts"

const openAIApiKey = import.meta.env.VITE_OPENAI_API_KEY;
const llm = new ChatOpenAI({ apiKey: openAIApiKey })

/**
** Challenge: **
1. Create prompt to turn user's question into a stanalone qustion ( Hint: The AI understands the concept of standalone questions. You don't need to explain it. Just ask for it)
2. Create a chain with the prompt and model.
3. Invoke the chain remembering to pass in a quetion.
4. Log out the output
**/

// A string holding parsing of the prompt
const standaloneQuetionTemplate = "Given a question, convert into a standalone question. question: {quetion} standalone question:"

// A prompt created using PromptTemplate and the fromTemplate method
const standaloneQuestionPrompt = PromptTemplate.fromTemplate(standaloneQuetionTemplate)

// Take the standaloneQuestionTemplate & PIPE the model
const standaloneQuestionChain = standaloneQuestionPrompt.pipe(llm);

// Await the response when you invoke the chain
// remember to pass in a question 
const response = await standaloneQuestionChain.invoke({ quetion: " I want to learn LLM, RAG & Vector DB. There are multiple resource available over internet, so How do I get started? or which resource I should refer?" })

console.log(response.content)