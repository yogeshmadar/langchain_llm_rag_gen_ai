import { SupabaseVectorStore } from "@langchain/community/vectorstores/supabase";
import { OpenAIEmbeddings } from "@langchain/openai";
import { createClient } from "@supabase/supabase-js";

const openAIApiKey = import.meta.env.VITE_OPENAI_API_KEY;
const sbApiKey = import.meta.env.VITE_SUPABASE_KEY;
const sbUrl = import.meta.env.VITE_SUPABASE_URL;

const client = createClient(sbUrl, sbApiKey)
const embedding = new OpenAIEmbeddings({ openAIApiKey })

const vectorStores = new SupabaseVectorStore(embedding, {
    client,
    tableName: 'documents',
    queryName: 'match_documents',
})

const retriever = vectorStores.asRetriever();

export { retriever }