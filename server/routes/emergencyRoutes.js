const express=require("express");

const router=express.Router();

const {addContact,getContacts}=require("../controllers/emergencyController");

router.post("/",addContact);

router.get("/",getContacts);

module.exports=router;