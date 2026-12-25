import "dotenv/config";
import {PDFLoader} from "@langchain/community/document_loaders/fs/pdf"
import { PineconeStore } from "@langchain/pinecone"
import {RecursiveCharacterTextSplitter} from "@langchain/textsplitters"
import { embeddings,pineconeIndex,namespace } from "./pinecone.js"

const loader= new PDFLoader("data/beyonder_company_policy.pdf")
const docs=await loader.load()

const splitter=new RecursiveCharacterTextSplitter({
    chunkSize:500,
    chunkOverlap:100
})

const chunks=await splitter.splitDocuments(docs)

console.log("reach")
await PineconeStore.fromDocuments(chunks,embeddings,{
    pineconeIndex,namespace
})


console.log("all data store in vector db")
