import {apiResponse} from '../utils/apiResponse.js';
import {apiError} from '../utils/apiError.js'
import {hashPassword,verifyPassword} from '../utils/password_utils.js'
import { UserSchema } from '../models/user.js';
import {createTable, checkRecordExists, insertRecord} from '../utils/sqlFunctions.js'
import {generateAccessToken} from '../utils/generateToken.js'

export const register = async(req, res)=>{
    const {email,password,fullName,regNo,role} = req.body;
     if (!email || !password || !fullName || !regNo || !role) {
    return res.status(400).json(new apiError(400, "No field can be empty!"));
  }
  
  if(role.toLowerCase() !="teacher" && role.toLowerCase() !="student"){
    console.log(typeof(role));
    return res.status(400).json(new apiError(400, "Role is incorrect"));
  }
    const hashedPassword = await hashPassword(password);
    
    const user = {
    email,
    password: hashedPassword,
    fullName: fullName,
    regNo: regNo,
    role:role
  };
  try{
    await createTable(UserSchema);
    const userAlreadyExists = await checkRecordExists("users","regNo",regNo);
    console.log(userAlreadyExists);
    if(userAlreadyExists){
       res.status(409).json(new apiError(409, "User Already Exists"));
    }
    else{
      await insertRecord("users",user);
      const existingUser = await checkRecordExists("users","regNo",regNo);
      console.log(existingUser);
      const token = generateAccessToken(existingUser.id);
      console.log(token);

      return res.status(201).json(
       new apiResponse(
        201,
        {
          user:{
            id:existingUser.id,
            email:existingUser.email,
            role:existingUser.role,
            fullName:existingUser.fullName,
            regNo:existingUser.regNo
          },
          token
        },
        "User Registered Successfully"
       )
      );
    }
  }
  catch(error){
        res.status(500).json({ error: error.message });
    res
      .status(500)
      .json(new apiError(500, `Internal Server Error:  ${error.message} `));
  }
  console.log(user);
     return res
        .status(201)
        .json(
          new apiResponse(
            201,
            { email, fullName },
            "User Registered successfuly"
          )
        );
}

export const login = async(req, res)=>{
  console.log("login api");
   if (!req.headers["content-type"]?.includes("application/json")) {
    return res.status(400).json({ error: "Invalid Content-Type" });
  }
  console.log(req.body);
   if (!req.body) {
    return res.status(400).json({ message: "Request body is missing" });
  }
   const {password,regNo,role} = req.body;
     if (!password || !regNo) {
    return res.status(400).json(new apiError(400, "No field can be empty!"));
  }
  try{
    const existingUser = await checkRecordExists("users","regNo",regNo);
    if(existingUser){
      const passwordMatch = verifyPassword(password, existingUser.password);
      if(passwordMatch){
        const token = generateAccessToken(existingUser.id);
        console.log(token);
      }
       else{
       res
        .status(401)
        .json(new apiError(401, "Email or Password is not corect"));
    }
    }
    else{
       res
        .status(401)
        .json(new apiError(401, "Email or Password is not corect"));
    }
  }
  catch(error){
      res.status(500).json({ error: error.message });
    res
      .status(500)
      .json(new apiError(500, `Internal Server Error:  ${error.message} `));
  }
}