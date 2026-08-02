const sqlite3 = require("sqlite3").verbose();
const createCsvWriter = require("csv-writer").createObjectCsvWriter;


const db = new sqlite3.Database(
    "./data/customers.db"
);



db.all(

`
SELECT

id,
name,
phone,
business,
service,
email,
notes,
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

        return;

    }



    const csvWriter = createCsvWriter({

        path:"leads.csv",

        header:[

            {
                id:"id",
                title:"ID"
            },

            {
                id:"name",
                title:"Name"
            },

            {
                id:"phone",
                title:"Phone"
            },

            {
                id:"business",
                title:"Business"
            },

            {
                id:"service",
                title:"Service"
            },

            {
                id:"email",
                title:"Email"
            },

            {
                id:"notes",
                title:"Notes"
            },

            {
                id:"lead_status",
                title:"Status"
            },

            {
                id:"created_at",
                title:"Created"
            }

        ]

    });



    csvWriter
    .writeRecords(rows)

    .then(()=>{


        console.log(
            "Leads exported successfully!"
        );

        console.log(
            "Created: leads.csv"
        );


        db.close();


    });



});

