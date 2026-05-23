"use server"

import sendEmail from "./email-action"

interface ContactProps{
    data:{
    name : string,
     email:string,
      
       message:string
    }
}

export default async function contactAction({data}:ContactProps) {

    await sendEmail(data)
    
}