require("dotenv").config();

const { Ollama } = require("ollama");

const { systemPrompt } = require("./company");


const ollama = new Ollama({

    host:
    process.env.OLLAMA_HOST ||
    "http://127.0.0.1:11434"

});


const DEFAULT_MODEL =
process.env.DEFAULT_MODEL ||
"llama3.2:3b";



async function checkOllama(){

    try{

        const response =
        await fetch(
            "http://127.0.0.1:11434/api/tags"
        );

        return response.ok;


    }catch(error){

        console.error(
            "Ollama unavailable:",
            error.message
        );

        return false;

    }

}




async function getModel(){

    try{

        const response =
        await fetch(
            "http://127.0.0.1:11434/api/tags"
        );


        const data =
        await response.json();


        const models =
        data.models.map(
            m => m.name
        );


        if(models.includes(DEFAULT_MODEL)){

            return DEFAULT_MODEL;

        }


        return models[0];


    }catch(error){

        return DEFAULT_MODEL;

    }

}





async function askAI(message, history = [], customer = null){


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
${JSON.stringify(customer)}

Use this information only to provide better customer service.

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



        // Previous conversation

        history.forEach(item => {


            messages.push({

                role:item.role,

                content:item.content

            });


        });



        // Current message

        messages.push({

            role:"user",

            content:message

        });





        const result =
        await ollama.chat({

            model:model,

            messages:messages,

            stream:false

        });



        return result.message.content;



    }catch(error){


        console.error(
            "AI Error:",
            error.message
        );


        return "I am sorry, I am having difficulty processing your request right now.";

    }


}




module.exports = {

    askAI

};