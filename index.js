import "dotenv/config"
import readline from "readline/promises";
import { ChatMistralAI } from "@langchain/mistralai";
import { HumanMessage,tool,createAgent } from "langchain";
import { sendEmail } from "./mail.service.js";
import * as z from "zod"

const emailToll=tool(
    sendEmail,
    {
        name:"emailTool",
        description:"use this tool to send an email.",
        schema:z.object({
            to:z.string().describe("The recepient's email adress"),
            html:z.string().describe("The Html content of the email"),
            subject:z.string().describe("The subject of the email.")
        })
    }
)

const rl=readline.createInterface({
    input:process.stdin,
    output:process.stdout
});


const model=new ChatMistralAI({
    model:"mistral-small-latest"
})

const agent=createAgent({
    model,
    tools:[emailToll]
})

const messages = []

while (true) {
    const userInput = await rl.question("\x1b[32mYou:\x1b[0m ")

    messages.push(new HumanMessage(userInput))

    const response = await agent.invoke({
        messages
    })

    messages.push(response.messages[response.messages.length-1])

    // console.log(response.messages[response.messages.length-1].text)
    console.log(`\x1b[34mAI:\x1b[0m ${response.messages[response.messages.length-1].content}`)
}

rl.close();