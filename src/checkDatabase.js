const sqlite3 = require("sqlite3").verbose();


const db = new sqlite3.Database("./data/customers.db");


console.log("Checking customers database...\n");



db.all(

    "SELECT * FROM customers",

    [],

    (err, rows)=>{


        if(err){

            console.log(
                "Database error:",
                err
            );

        } else {


            console.log(
                "Customers:"
            );


            console.log(rows);


        }


        db.close();


    }

);