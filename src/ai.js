require("dotenv").config();

const { Ollama } = require("ollama");
const { systemPrompt } = require("./company");


// Ollama connection

const OLLAMA_HOST =
process.env.OLLAMA_HOST ||
"http://127.0.0.1:11434";


const ollama = new Ollama({
    host: OLLAMA_HOST
});


// Model

const DEFAULT_MODEL =
process.env.DEFAULT_MODEL ||
"llama3.2:3b";




// Check Ollama

async function checkOllama(){

    try{

        const response = await fetch(
            `${OLLAMA_HOST}/api/tags`
        );

        return response.ok;


    }catch(error){

        console.log(
            "Ollama unavailable:",
            error.message
        );

        return false;

    }

}





// Get model

async function getModel(){

    try{

        const response = await fetch(
            `${OLLAMA_HOST}/api/tags`
        );


        const data = await response.json();


        const models =
        data.models.map(
            m => m.name
        );


        if(models.includes(DEFAULT_MODEL)){

            return DEFAULT_MODEL;

        }


        return models[0] || DEFAULT_MODEL;



    }catch(error){

        return DEFAULT_MODEL;

    }

}







// Main AI response

async function askAI(
    message,
    history = [],
    customer = null
){


    const available =
    await checkOllama();


    if(!available){

        return "Sorry, our AI assistant is temporarily unavailable.";

    }



    try{


        const model =
        await getModel();



        let customerContext = "";



        if(customer){

            customerContext = `

Customer Information:

Name: ${customer.name || ""}
Business: ${customer.business || ""}
Service: ${customer.service || ""}

`;

        }



        const messages = [


            {

                role:"system",

                content:
                systemPrompt +
                customerContext

            }


        ];



        history.forEach(item=>{


            messages.push({

                role:item.role,

                content:item.message

            });


        });




        messages.push({

            role:"user",

            content:message

        });





        const result = await ollama.chat({

            model:model,

            messages:messages,

            stream:false

        });



        return result.message.content;



    }catch(error){


        console.log(
            "AI Error:",
            error.message
        );


        return "Sorry, I am having trouble answering right now.";

    }


}









// Lead extractor

async function extractLead(message){


    try{


        const result = await ollama.chat({


            model:DEFAULT_MODEL,


            messages:[


                {

                    role:"system",

                    content:`

Extract customer lead information.

Return ONLY valid JSON.

Do not write explanations.
Do not use bullet points.
Do not use markdown.

Use exactly:

{
"name":"",
"business":"",
"service":"",
"email":"",
"notes":"",
"lead_status":""
}

If information is missing, leave it empty.

`

                },


                {

                    role:"user",

                    content:message

                }


            ],


            stream:false


        });





        let text =
        result.message.content;



        // Remove markdown

        text = text
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();




        // Extract JSON only

        const start =
        text.indexOf("{");


        const end =
        text.lastIndexOf("}");



        if(start !== -1 && end !== -1){

            text =
            text.substring(
                start,
                end + 1
            );

        }



        return JSON.parse(text);



    }catch(error){


        console.log(
            "Lead extraction error:",
            error.message
        );


        return null;


    }


}






module.exports = {

    askAI,

    extractLead

};