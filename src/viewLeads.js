const sqlite3 = require("sqlite3").verbose();


const db = new sqlite3.Database(
    "./data/customers.db"
);


console.log("\n===== 7TH MAC-DONALD VENTURES LEADS =====\n");


db.all(

`
SELECT 
id,
name,
business,
service,
email,
lead_status,
created_at

FROM customers

ORDER BY id DESC

`,

(err, rows)=>{


    if(err){

        console.log(
            "Database error:",
            err
        );

    }else{


        if(rows.length === 0){

            console.log(
                "No leads found yet."
            );


        }else{


            rows.forEach((lead)=>{


                console.log(
`
Lead ID: ${lead.id}
Name: ${lead.name}
Business: ${lead.business}
Service: ${lead.service}
Email: ${lead.email}
Status: ${lead.lead_status}
Created: ${lead.created_at}
---------------------------
`
                );


            });


        }


    }


    db.close();


});