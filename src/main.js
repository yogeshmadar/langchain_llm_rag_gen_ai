import { ChatOpenAI } from "@langchain/openai";
import { PromptTemplate } from "@langchain/core/prompts"
import { StringOutputParser } from "@langchain/core/output_parsers";
import { retriever } from "./utils/retriever";
import { combinedDocuments } from "./utils/combinedDocuments";
import { RunnablePassthrough, RunnableSequence } from "@langchain/core/runnables";
import { formatConvHistory } from "./utils/formatConvHistory";

document.addEventListener('submit', (e) => {
    e.preventDefault()
    progressConversation()
})


const openAIApiKey = import.meta.env.VITE_OPENAI_API_KEY;
const llm = new ChatOpenAI({ apiKey: openAIApiKey })


// A string holding parsing of the prompt
const standaloneQuetionTemplate = `Given some conversation history (if any) and a question, convert the question into a standalone question. 
conversation history: {conv_history}
question: {question} 
standalone question:
`

// A prompt created using PromptTemplate and the fromTemplate method
const standaloneQuestionPrompt = PromptTemplate.fromTemplate(standaloneQuetionTemplate)

// Answer template & prompt
const answerTemplate = ` You are a helpful and enthusiastic Linux support assistant. 
Answer the given question based on the provided context and conversation history. 
- First, try to find the answer in the given context. 
- If not available, check the conversation history. 
- If you still don't know, respond with: "I'm sorry, I don't know the answer to that. You can email help@example.com for further assistance." Do not invent an answer.

Tone & Style: 
- Speak like you are chatting with a friendly peer. 
- If the user seems frustrated, acknowledge it with empathy before giving the answer. 
- Format answers in clean and semantic HTML. Use minimal tags (<b>, <i>, <u>, <ul>, <ol>, <code>, <blockquote>, <h3>, <h4>) for clarity, only when it is requird. 
- Highlight important points using <b> or inline color styling. 
- Structure content into readable sections where necessary.
- Just add a line break (\n) or use <br> or a new paragraph <p> between your main answer and the engagement prompt.

context: {context}
conversation history: {conv_history}
question: {question}
answer:
`
const answerPrompt = PromptTemplate.fromTemplate(answerTemplate);


// Take the standaloneQuestionTemplate & PIPE the model
// const chain = standaloneQuestionPrompt.pipe(llm).pipe(new StringOutputParser()).pipe(retriever).pipe(combinedDocuments);

// Runnable Serquence Chain

const standaloneQuestionChain = standaloneQuestionPrompt.pipe(llm).pipe(new StringOutputParser())
const retrieverChain = RunnableSequence.from([prevResult => prevResult.standalone_question, retriever, combinedDocuments])
const answerChain = answerPrompt.pipe(llm).pipe(new StringOutputParser())


const chain = RunnableSequence.from([

    {
        standalone_question: standaloneQuestionChain,
        original_input: new RunnablePassthrough()
    },
    {
        context: retrieverChain,
        question: ({ original_input }) => original_input.question,
        conv_history: ({ original_input }) => original_input.conv_history
    },
    answerChain
])

// Await the response when you invoke the chain

// const response = await chain.invoke({
//     question: "There are some commands I wanted to learn. by the way What a 'which echo' command does? as it always confuse me."
// })

// console.log(response)


const convHistory = []

async function progressConversation() {
    // console.log("Hello")
    const userInput = document.getElementById('user-input')
    const chatbotConversation = document.getElementById('chatbot-conversation-container')
    const question = userInput.value
    userInput.value = ''

    // Question : "There are some commands I wanted to learn. by the way What a 'which echo' command does? as it always confuse me."
    const response = await chain.invoke({
        question,
        conv_history: formatConvHistory(convHistory)
    })

    console.log(`Question:${question} \n\nResponse: ${response}`)

    convHistory.push(question)
    convHistory.push(response)

    // add human message
    const newHumanSpeechBubble = document.createElement('div')
    newHumanSpeechBubble.classList.add('speech', 'speech-human')
    chatbotConversation.appendChild(newHumanSpeechBubble)
    newHumanSpeechBubble.textContent = question
    chatbotConversation.scrollTop = chatbotConversation.scrollHeight
    // const response = await chain.invoke({
    //     question: question
    // })

    // add AI message
    const newAiSpeechBubble = document.createElement('div')
    newAiSpeechBubble.classList.add('speech', 'speech-ai')
    chatbotConversation.appendChild(newAiSpeechBubble)
    newAiSpeechBubble.innerHTML = response
    chatbotConversation.scrollTop = chatbotConversation.scrollHeight
}
// progressConversation()