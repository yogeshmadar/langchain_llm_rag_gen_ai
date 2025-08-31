import { RecursiveCharacterTextSplitter } from "langchain/text_splitter";
import { SupabaseVectorStore } from "@langchain/community/vectorstores/supabase";
import { OpenAIEmbeddings } from "@langchain/openai";
import { createClient } from "@supabase/supabase-js";



try {
    const result = await fetch('../Linux_Commands.txt')
    const text = await result.text();

    // console.log(text)
    const splitter = new RecursiveCharacterTextSplitter({
        chunkSize: 500,
        separators: ['\n\n', '\n', ' ', ''],
        chunkOverlap: 50
    })
    const output = await splitter.createDocuments([text])

    console.log(output)

    const sbUrl = import.meta.env.VITE_SUPABASE_URL;
    const sbApiKey = import.meta.env.VITE_SUPABASE_KEY;
    const openAIApiKey = import.meta.env.VITE_OPENAI_API_KEY;

    const client = createClient(sbUrl, sbApiKey)

    await SupabaseVectorStore.fromDocuments(
        output,
        new OpenAIEmbeddings({ openAIApiKey }), // fixed here
        {
            client,
            tableName: "documents", // fixed casing
        }
    );


} catch (error) {
    console.log("TRY " + error)
}
