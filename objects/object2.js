let user1=[
    {
        "name":"Gagan",
        "age":30,
        "paid":true,
        "phonenumber":[1245145,789451,7894511],
        "address":[
                        {"area1":"whitefield"},
                        {"area2":"HSR"},
                        {"area3":"Sarjapur"}
                    ]
    },
    {
        "name":"Vikas",
        "age":35,
        "paid":true,
        "phonenumber":[1245145,789451,7894511],
        "address":[
                        {"area1":"whitefield"},
                        {"area2":"HSR"},
                        {"area3":"Sarjapur"}
                    ]
    }
]

// console.log(user1);
console.log(user1[1].name);         // Vikas
console.log(user1[1].address[1].area2);     //HSR