const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./data/customers.db", (err) => {

    if (err) {

        console.log("Database connection error:", err);

    } else {

        console.log("Customer database connected");

    }

});


// Create database tables

db.serialize(() => {


    db.run(`
    CREATE TABLE IF NOT EXISTS customers (

        id INTEGER PRIMARY KEY AUTOINCREMENT,

        phone TEXT UNIQUE,

        name TEXT DEFAULT 'WhatsApp Customer',

        business TEXT,

        service TEXT,

        email TEXT,

        notes TEXT,

        lead_status TEXT DEFAULT 'New',

        created_at DATETIME DEFAULT CURRENT_TIMESTAMP

    )
    `);



    db.run(`
    CREATE TABLE IF NOT EXISTS messages (

        id INTEGER PRIMARY KEY AUTOINCREMENT,

        customer_id INTEGER,

        role TEXT,

        message TEXT,

        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

        FOREIGN KEY(customer_id)
        REFERENCES customers(id)

    )
    `);


});




// Find existing customer or create new customer

function getOrCreateCustomer(phone, callback) {


    db.get(

        "SELECT * FROM customers WHERE phone = ?",

        [phone],

        (err, customer) => {


            if (err) {

                console.log(err);

                callback(null);

                return;

            }



            if (customer) {


                callback(customer);



            } else {



                db.run(

                    `
                    INSERT INTO customers(phone)

                    VALUES(?)
                    `,

                    [phone],


                    function(err){


                        if(err){

                            console.log(err);

                            callback(null);


                        } else {


                            callback({

                                id: this.lastID,

                                phone: phone,

                                name: "WhatsApp Customer",

                                lead_status: "New"

                            });


                        }


                    }


                );


            }


        }


    );


}






// Save conversation message

function saveMessage(customerId, role, message){


    db.run(

        `
        INSERT INTO messages

        (customer_id, role, message)

        VALUES (?, ?, ?)

        `,


        [

            customerId,

            role,

            message

        ],


        (err)=>{


            if(err){

                console.log(
                    "Message save error:",
                    err
                );

            }


        }


    );


}







// Get previous conversation history

function getHistory(customerId, callback){


    db.all(

        `
        SELECT role, message

        FROM messages

        WHERE customer_id = ?

        ORDER BY id ASC

        LIMIT 20

        `,


        [customerId],


        (err, rows)=>{


            if(err){

                console.log(err);

                callback([]);


            } else {


                callback(rows);


            }


        }


    );


}







// Update customer lead information

function updateLead(customerId, data){


    db.run(

        `
        UPDATE customers

        SET

        name = COALESCE(?, name),

        business = COALESCE(?, business),

        service = COALESCE(?, service),

        email = COALESCE(?, email),

        notes = COALESCE(?, notes),

        lead_status = COALESCE(?, lead_status)


        WHERE id = ?

        `,


        [

            data.name,

            data.business,

            data.service,

            data.email,

            data.notes,

            data.lead_status,

            customerId

        ],


        (err)=>{


            if(err){


                console.log(
                    "Lead update error:",
                    err
                );


            } else {


                console.log(
                    "Lead information updated"
                );


            }


        }


    );


}






module.exports = {


    getOrCreateCustomer,

    saveMessage,

    getHistory,

    updateLead


};