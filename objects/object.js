let user=
        {
                "name":"Gagan",
                "age":30,
                "paid":true,
                "phonenumber":[1245145,789451,7894511]
        };
        
console.log(typeof user);           //object
console.log(user);
console.log(user.age);              //  30    dot annotation
console.log(user["name"]);          //  Gagan   bracket annotation
console.log(user.phonenumber[1]);   // 789451
console.log(user["phonenumber"][0]);        //1245145   bracket annotation

user.courses=["JS","PW","AI"] // add if entry not found
console.log(user);