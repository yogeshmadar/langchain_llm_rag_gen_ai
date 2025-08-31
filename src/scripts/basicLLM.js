import { ChatOpenAI } from "@langchain/openai";
import { PromptTemplate } from "@langchain/core/prompts"

const openAIApiKey = import.meta.env.VITE_OPENAI_API_KEY;

// Initialize the LLM
const llm = new ChatOpenAI({ apiKey: openAIApiKey })

// Create a Prompt Template
// const tweetTemplate = "Generate a promotional tweet for a product, from this product description: {productDesc}"
const tweetTemplate = "Provide an answer based on the question asked, question: {question}"
const tweetPrompt = PromptTemplate.fromTemplate(tweetTemplate);

// Build a Chain : 
// pipe means → take the output of one step and send it into the next.
// Here: tweetPrompt → formats the input → sends it into llm.
const tweetChain = tweetPrompt.pipe(llm)

//Run the Chain
const response = await tweetChain.invoke({ quetion: "How to install Java" })

console.log(response.content)