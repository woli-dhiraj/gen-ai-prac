import getLLMResponse from "./llm.js";
import { getVetorStore } from "./pinecone.js";

let question="how many leave any employee get yearly in beyonder company";
let vectorStore=await getVetorStore();

const result=await vectorStore.similaritySearch(question,3);

const context=result.map((docs)=> docs.pageContent).join("\n");

const prompt=`Answer the question from the given context if data is not present dont provide fake info just say i dont have that data or in more struture way 
context: ${context}

question:${question}
`

const response=await getLLMResponse(prompt);

console.log(response)