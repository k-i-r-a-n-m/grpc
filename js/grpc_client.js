const grpc = require("@grpc/grpc-js");
const protoLoader = require("@grpc/proto-loader");

const PROTO_PATH = "../calculator.proto";

// Load proto
const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true,
});

const calculatorProto =
  grpc.loadPackageDefinition(packageDefinition).calculator;

// Create client
const client = new calculatorProto.Calculator(
  "localhost:50051",
  grpc.credentials.createInsecure()
);

// Export wrapper functions (PROMISE-based) function add(a, b) {
function add(a, b) {
  return new Promise((resolve, reject) => {
    client.Add({ a, b }, (err, response) => {
      if (err) {
        return reject(err);
      }
      resolve(response.result);
    });
  });
}

module.exports = {
  add,
};

// // Call Add
// client.Add({ a: 50, b: 20 }, (err, response) => {
//   if (err) {
//     console.error("Error:", err);
//   } else {
//     console.log("Result:", response.result);
//   }
// });
