let user=
        {
                "name":"Gagan",
                "age":30,
                "paid":true,
                "phonenumber":[1245145,789451,7894511]
        };

console.log(Object.keys(user));         // [ 'name', 'age', 'paid', 'phonenumber' ]

console.log(Object.values(user));       // [ 'Gagan', 30, true, [ 1245145, 789451, 7894511 ] ]

console.log(Object.entries(user));      
// [
//   [ 'name', 'Gagan' ],
//   [ 'age', 30 ],
//   [ 'paid', true ],
//   [ 'phonenumber', [ 1245145, 789451, 7894511 ] ]
// ]