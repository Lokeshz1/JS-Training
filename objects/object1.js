let user=
        {
                "name":"Gagan",
                "age":30,
                "paid":true,
                "phonenumber":[1245145,789451,7894511],
                "address":{
                                "area":"Whitefield",
                                "city":"BLR",
                                "pincode":566675
                          }
        };

console.log(user);
console.log(user.address.pincode);      //  566675
console.log(user["address"]["area"]);   //  Whitefield