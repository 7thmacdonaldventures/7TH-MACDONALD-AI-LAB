const fs = require("fs");
const path = require("path");


const leadsFile = path.join(
    __dirname,
    "leads.json"
);



function loadLeads(){

    if(!fs.existsSync(leadsFile)){

        fs.writeFileSync(
            leadsFile,
            JSON.stringify([])
        );

    }


    return JSON.parse(
        fs.readFileSync(leadsFile)
    );

}




function saveLead(lead){

    const leads = loadLeads();


    leads.push({

        ...lead,

        createdAt:
        new Date().toISOString()

    });



    fs.writeFileSync(

        leadsFile,

        JSON.stringify(
            leads,
            null,
            2
        )

    );

}



function getLeads(){

    return loadLeads();

}



module.exports = {

    saveLead,
    getLeads

};