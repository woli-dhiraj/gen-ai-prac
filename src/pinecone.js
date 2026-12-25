import { Pinecone } from "@pinecone-database/pinecone";
import { PineconeEmbeddings, PineconeStore } from "@langchain/pinecone";

const pc = new Pinecone({
  apiKey: process.env.PINECONE_API_KEY,
});
export const pineconeIndex = pc.Index("company-policy");

export const embeddings = new PineconeEmbeddings({
  model: "multilingual-e5-large",
});


export const namespace ="beyonder-policy";

export const getVetorStore = async () => {
const vectorStore=await  PineconeStore.fromExistingIndex(embeddings, { pineconeIndex, namespace });
return vectorStore;
};
