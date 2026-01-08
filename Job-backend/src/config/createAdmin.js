const bcrypt = require("bcryptjs");

const Admin=require("../models/admin.model.js");

const createAdmin=async()=>{
    const existing=await Admin.findOne(({email:"mdbanufareedam@gmail.com"}));
    if(existing) return ;
    const hashedPassword=await bcrypt.hash("Fareeda@28",10);

    await Admin.create({
        email:"mdbanufareedam@gmail.com",
        password:hashedPassword,
    });

    console.log("default admin created");
};

module.exports=createAdmin;