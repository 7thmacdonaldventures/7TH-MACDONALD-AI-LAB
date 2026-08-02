const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./data/customers.db", (err) => {
    if (err) {
        console.log("Database connection error:", err);
    } else {
        console.log("Customer database connected");
    }
});

// Create customers table

db.run(`
CREATE TABLE IF NOT EXISTS customers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    phone TEXT UNIQUE,
    name TEXT,
    conversation TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
`);


// Save customer conversation

function saveCustomer(phone, name, conversation) {

    db.run(
        `
        INSERT INTO customers (phone, name, conversation)
        VALUES (?, ?, ?)
        ON CONFLICT(phone)
        DO UPDATE SET 
        conversation = excluded.conversation
        `,
        [phone, name, conversation],
        (err) => {
            if(err){
                console.log("Save error:", err);
            } else {
                console.log("Customer saved");
            }
        }
    );
}


// Get customer history

function getCustomer(phone, callback){

    db.get(
        "SELECT * FROM customers WHERE phone = ?",
        [phone],
        (err,row)=>{

            if(err){
                console.log(err);
                callback(null);
            }
            else{
                callback(row);
            }

        }
    );

}


module.exports = {
    saveCustomer,
    getCustomer
};