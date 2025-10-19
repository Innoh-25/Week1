const {connectDB,mongoose} = require('./db');
const {pharmacist} = require('./models/pharmacist');
const {patient} = require('./models/patients');

async function main(){
    await connectDB();

    await pharmacist.deleteMany({});
    await patient.deleteMany({});

    await pharmacist.insertMany([
        {name:"Jose",phone_no:+254728363849,email:"jose@gmail.com"},
        {name:"Danny",phone_no:+254728493084,email:"Danny@gmail.com"}
    ]);

    await patient.insertMany([
        {name:"John Torori",idNo:38429387,email:"tororijohn@gmail.com"},
        {name:"Mercy Chepkirui",idNo:93859302,email:"chepkirui@gmail.com"}
    ])

    console.log("Data successfully populated, good job!")
    await mongoose.disconnect();
}

main();