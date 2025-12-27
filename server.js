/*PART "2"*/
// Q1
// const http = require("http");
// const fs = require("fs");

// const server = http.createServer((req, res) => {

//   if (req.method === "POST" && req.url === "/users") {

//     let body = "";
//     req.on("data", chunk => {
//       body += chunk;
//     });

//     req.on("end", () => {
//       const newUser = JSON.parse(body);
//       fs.readFile("users.json", "utf8", (err, data) => {
//         const users = JSON.parse(data);
//         const exists = users.find(
//           user => user.email === newUser.email
//         );

//         if (exists) {
//           res.writeHead(400);
//           return res.end("Email exists");
//         }
//         users.push(newUser);
//         fs.writeFile(
//           "users.json",
//           JSON.stringify(users),
//           () => {
//             res.writeHead(201);
//             res.end("User added");
//           }
//         );
//       });
//     });

//   } else {
//     res.writeHead(404);
//     res.end("Not Found");
//   }
// });

// server.listen(3000);
// Q2
// const http = require("http");
// const fs = require("fs");

// const server = http.createServer((req, res) => {
//   if (req.method === "PATCH" && req.url.startsWith("/user/")) {

//     const id = parseInt(req.url.split("/")[2]);
//     let body = "";

//     req.on("data", chunk => {
//       body += chunk;
//     });

//     req.on("end", () => {
//       const newData = JSON.parse(body);

//       fs.readFile("users.json", "utf8", (err, data) => {
//         const users = JSON.parse(data);

//         const user = users.find(u => u.id === id);

//         if (!user) {
//           res.writeHead(404);
//           return res.end("User not found");
//         }


//         if (newData.name) user.name = newData.name;
//         if (newData.age) user.age = newData.age;
//         if (newData.email) user.email = newData.email;

//         fs.writeFile(
//           "users.json",
//           JSON.stringify(users),
//           () => {
//             res.writeHead(200);
//             res.end("User updated");
//           }
//         );
//       });
//     });

//   } else {
//     res.writeHead(404);
//     res.end("Not Found");
//   }
// });

// server.listen(3000);
// Q3
// const http = require("http");
// const fs = require("fs");

// const server = http.createServer((req, res) => {

//   if (req.method === "DELETE" && req.url.startsWith("/user/")) {

//     const id = parseInt(req.url.split("/")[2]);

//     fs.readFile("users.json", "utf8", (err, data) => {
//       const users = JSON.parse(data);

//       const index = users.findIndex(u => u.id === id);

//       if (index === -1) {
//         res.writeHead(404);
//         return res.end("User not found");
//       }

//       users.splice(index, 1);

//       fs.writeFile(
//         "users.json",
//         JSON.stringify(users),
//         () => {
//           res.writeHead(200);
//           res.end("User deleted");
//         }
//       );
//     });

//   } else {
//     res.writeHead(404);
//     res.end("Not Found");
//   }
// });

// server.listen(3000);
// Q4
// const http = require("http");
// const fs = require("fs");

// const server = http.createServer((req, res) => {

//   if (req.method === "GET" && req.url === "/user") {

//     fs.readFile("users.json", "utf8", (err, data) => {
//       if (err) {
//         res.writeHead(500);
//         return res.end("Error reading users file");
//       }

//       res.writeHead(200, { "Content-Type": "application/json" });
//       res.end(data);
//     });

//   } else {
//     res.writeHead(404);
//     res.end("Not Found");
//   }

// });

// server.listen(3000);
// Q5
// const http = require("http");
// const fs = require("fs");

// const server = http.createServer((req, res) => {

//   if (req.method === "GET" && req.url.startsWith("/user/")) {

//     const id = parseInt(req.url.split("/")[2]);

//     fs.readFile("users.json", "utf8", (err, data) => {
//       if (err) {
//         res.writeHead(500);
//         return res.end("Error reading users file");
//       }

//       const users = JSON.parse(data);

//       const user = users.find(u => u.id === id);

//       if (!user) {
//         res.writeHead(404);
//         return res.end("User not found");
//       }

//       res.writeHead(200, { "Content-Type": "application/json" });
//       res.end(JSON.stringify(user));
//     });

//   } else {
//     res.writeHead(404);
//     res.end("Not Found");
//   }

// });
// server.listen(3000);
