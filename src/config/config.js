var admin = require("firebase-admin");

var serviceAccount = require("../../dswapprest03-firebase-adminsdk-fb.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

module.exports = admin;