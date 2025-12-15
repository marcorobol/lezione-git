import jwt from "jsonwebtoken";

var payload = { email: "marco.robol@unitn.it" }
var options = { expiresIn: 86400 } // expires in 24 hours
var token = jwt.sign(payload, process.env.SUPER_SECRET, options);

console.log(token);

jwt.verify(token, "passkey", function(err, decoded) {
    if (err) console.log('Token not valid', decoded)
    else console.log('Token valid', decoded)
});