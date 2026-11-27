export interface AUInterface{
    name:string,
    email:string,
    password:string,
    role?:"attendee" | "organizer";
}

export interface LOGInterface{
    email:string,
    password:string
}

