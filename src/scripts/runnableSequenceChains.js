import { ChatOpenAI } from "@langchain/openai";
import { PromptTemplate } from "@langchain/core/prompts"
import { StringOutputParser } from "@langchain/core/output_parsers";
import { RunnablePassthrough, RunnableSequence } from "@langchain/core/runnables";

const openAIApiKey = import.meta.env.VITE_OPENAI_API_KEY;
const llm = new ChatOpenAI({ apiKey: openAIApiKey })


//Punctuations template & prompt
const punctuationTemplate = `Given a sentence, add punctuation where needed.
    sentence: {sentence}
    sentence with punctuation:
    `
const punctuationPrompt = PromptTemplate.fromTemplate(punctuationTemplate)

// Grammer template & prompt
const grammarTemplate = `Given a sentence correct the grammar.
    sentence: {punctuated_sentence}
    sentence with correct grammar:
    `
const grammarPrompt = PromptTemplate.fromTemplate(grammarTemplate);

const translationTemplate = `Given a sentence,  translate that sentence into {language}.
    sentence: {grammatically_correct_sentence}
    translated sentence:
    `
const translationPrompt = PromptTemplate.fromTemplate(translationTemplate);

// PIPE the model
// const chain = punctuationPrompt.pipe(llm).pipe(new StringOutputParser()).pipe(retriever).pipe(combinedDocuments);


const punctuationChain = RunnableSequence.from([punctuationPrompt, llm, new StringOutputParser()])
const grammarChain = RunnableSequence.from([grammarPrompt, llm, new StringOutputParser()])
const translationChain = RunnableSequence.from([translationPrompt, llm, new StringOutputParser()])

const chain = RunnableSequence.from([
    {
        punctuated_sentence: punctuationChain,
        // original_input: original_input => console.log(original_input),
        original_input: new RunnablePassthrough()
    },

    // prevResult => console.log(prevResult),
    {
        grammatically_correct_sentence: grammarChain,
        language: ({ original_input }) => original_input.language
    },

    prevResult => {
        console.log(prevResult.grammatically_correct_sentence)
        return prevResult
    },
    translationChain
])


// Await the response when you invoke the chain
const response = await chain.invoke({
    sentence: "i did dont liked mondays",
    language: 'kannada'
})

console.log(response)

