const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./data/customers.db");


const columns = [

    "business TEXT",

    "service TEXT",

    "email TEXT",

    "notes TEXT",

    "lead_status TEXT DEFAULT 'New'"

];



columns.forEach((column)=>{


    db.run(

        `ALTER TABLE customers ADD COLUMN ${column}`,

        (err)=>{


            if(err){

                if(err.message.includes("duplicate column")){

                    console.log(
                        "Already exists:",
                        column
                    );

                }else{

                    console.log(
                        "Upgrade error:",
                        err.message
                    );

                }


            }else{


                console.log(
                    "Added:",
                    column
                );


            }


        }

    );


});



db.close(()=>{

    console.log(
        "Database upgrade completed"
    );

});