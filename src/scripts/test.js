import { ChatOpenAI } from "@langchain/openai";
import { PromptTemplate } from "@langchain/core/prompts"
import { StringOutputParser } from "@langchain/core/output_parsers";
import { retriever } from "../../utils/retriever";
import { combinedDocuments } from "../../utils/combinedDocuments";

const openAIApiKey = import.meta.env.VITE_OPENAI_API_KEY;
const llm = new ChatOpenAI({ apiKey: openAIApiKey })


// A string holding parsing of the prompt
const standaloneQuetionTemplate = "Given a question, convert into a standalone question. question: {quetion} standalone question:"

// A prompt created using PromptTemplate and the fromTemplate method
const standaloneQuestionPrompt = PromptTemplate.fromTemplate(standaloneQuetionTemplate)

// Answer template & prompt
const answerTemplate = ` You are a helpful and enthusiastic support bot who can answer a given question about the Linux based on the context provided. Try to find the answer in the context. If you really don't know the answer, say "I'm sorry I don't know the answer to that." And direct the questioner to email help@example.com. Don't try to make up the answer. Always speak as if you were chatting to a friend.
context: {context}
question: {question}
answer:
`
const answerPrompt = PromptTemplate.fromTemplate(answerTemplate);


// Take the standaloneQuestionTemplate & PIPE the model
const chain = standaloneQuestionPrompt.pipe(llm).pipe(new StringOutputParser()).pipe(retriever).pipe(combinedDocuments);

// Await the response when you invoke the chain
// const response = await chain.invoke({ quetion: "There are some commands I wanted to learn. by the way What a 'which echo' command does? as it always confuse me:(" })

// console.log(response)


// const response2 = await retriever.invoke('What does the "which echo" command do?')
// console.log(response2)


