const { Client, LocalAuth } = require("whatsapp-web.js");
const qrcode = require("qrcode-terminal");

const {
    getOrCreateCustomer,
    saveMessage,
    getHistory,
    updateLead

} = require("./customerMemory");


const {
    askAI,
    extractLead

} = require("./ai");




// Create WhatsApp client

const client = new Client({

    authStrategy: new LocalAuth(),

    puppeteer: {

        headless: true,

        args: [

            "--no-sandbox",
            "--disable-setuid-sandbox"

        ]

    }

});




// QR Code

client.on("qr", (qr)=>{

    console.log("Scan QR Code:");

    qrcode.generate(qr,{small:true});

});





// Ready

client.on("ready",()=>{

    console.log(
        "WhatsApp AI Assistant is ready!"
    );

});








// Incoming messages

client.on("message", async(message)=>{


    try{


        // Ignore status

        if(message.from === "status@broadcast"){

            return;

        }



        // Ignore groups

        if(message.from.includes("@g.us")){

            console.log(
                "Group message ignored"
            );

            return;

        }





        const phone = message.from;

        const userMessage = message.body;





        console.log("----------------------------");

        console.log(
            "Message:",
            userMessage
        );

        console.log(
            "From:",
            phone
        );

        console.log("----------------------------");








        // Find or create customer

        getOrCreateCustomer(

            phone,

            async(customer)=>{



                if(!customer){

                    console.log(
                        "Customer error"
                    );

                    return;

                }





                // Get conversation history

                getHistory(

                    customer.id,

                    async(history)=>{





                        // Generate AI response

                        const aiReply = await askAI(

                            userMessage,

                            history,

                            customer

                        );








                        // Send AI response

                        await message.reply(
                            aiReply
                        );



                        console.log(
                            "AI reply sent"
                        );








                        // Save customer message

                        saveMessage(

                            customer.id,

                            "user",

                            userMessage

                        );








                        // Save AI response

                        saveMessage(

                            customer.id,

                            "assistant",

                            aiReply

                        );








                        // Extract lead details

                        const leadData = await extractLead(
                            userMessage
                        );




                        if(leadData){


                            updateLead(

                                customer.id,

                                leadData

                            );


                        }







                    }

                );





            }

        );







    }catch(error){



        console.log(

            "WhatsApp Error:",

            error.message

        );



    }



});







// Start WhatsApp

client.initialize();