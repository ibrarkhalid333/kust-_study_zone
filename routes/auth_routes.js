import express from 'express';
import {register, login} from '../controllers/authController.js';


const router = express.Router();

router.get("/user", (req, res) => {
  const user = [
    {
      success: true,
      message: "api working fine",
    },
    {
      success:true,
      user:{
        id:"2000230242",
        name:"UserA"
      }
    }
  ];
  res.json(user);
});

router.post('/register', register);
router.post('/login',login);


export const authRoute = router;