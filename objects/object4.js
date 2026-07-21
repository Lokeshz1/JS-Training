let user = 
{
    "name" : "Lokesh",
    "age"  : 31,
    "address": "Nagpur",
    "paid" : true,
    "phonenumber": [753738, 36873, 3876376]
}

for (let key in user) 
{
    console.log("Key is "+ key+ " Value is "+ user[key]);
}