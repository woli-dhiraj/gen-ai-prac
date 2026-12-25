import getLLMResponse from "./src/llm.js";

const prompt="hello";

const response=await getLLMResponse(prompt)

console.log(response)