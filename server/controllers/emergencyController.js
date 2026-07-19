const EmergencyContact = require("../models/EmergencyContact");

// Add Contact
const addContact = async(req,res)=>{
    try{

        const contact = await EmergencyContact.create(req.body);

        res.status(201).json({
            success:true,
            message:"Emergency Contact Added",
            data:contact
        });

    }catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        });
    }
};

// Get Contacts

const getContacts = async(req,res)=>{

    try{

        const contacts = await EmergencyContact.find();

        res.json({
            success:true,
            total:contacts.length,
            data:contacts
        });

    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }

};

module.exports={addContact,getContacts};