const fs = require("fs");
const path = require("path");


const memoryFile = path.join(
    __dirname,
    "customers.json"
);



function loadCustomers(){

    if(!fs.existsSync(memoryFile)){

        fs.writeFileSync(
            memoryFile,
            JSON.stringify([])
        );

    }


    return JSON.parse(
        fs.readFileSync(memoryFile)
    );

}




function saveCustomer(customerID, data){

    const customers = loadCustomers();


    let customer =
    customers.find(
        c => c.customerID === customerID
    );


    if(customer){

        Object.assign(
            customer,
            data
        );

    } else {


        customers.push({

            customerID,

            ...data

        });


    }



    fs.writeFileSync(

        memoryFile,

        JSON.stringify(
            customers,
            null,
            2
        )

    );

}




function getCustomer(customerID){

    const customers =
    loadCustomers();


    return customers.find(

        c => c.customerID === customerID

    );

}




module.exports = {

    saveCustomer,
    getCustomer

};