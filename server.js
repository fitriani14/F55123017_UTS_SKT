import grpc from "@grpc/grpc-js";
import protoLoader from "@grpc/proto-loader";

const packageDef = protoLoader.loadSync("geometry.proto");
const grpcObject = grpc.loadPackageDefinition(packageDef).geometry;

const server = new grpc.Server();

function hitungpersegi(call, callback) {
    const { sisi } = call.request;
    const luas = sisi * sisi;
    callback(null, { luas });
}
function hitungpersegipanjang(call, callback) {
    const { panjang, lebar } = call.request;
    const luas = panjang * lebar;
    callback(null, { luas });
}
function hitungsegitiga(call, callback) {
    const { alas, tinggi } = call.request;
    const luas = 0.5 * alas * tinggi;
    callback(null, { luas });
}
function hitunglingkaran(call, callback) {
    const { jari_jari } = call.request;
    const luas = Math.PI * jari_jari * jari_jari;
    callback(null, { luas });
}

server.bindAsync(
  "0.0.0.0:50051",
  grpc.ServerCredentials.createInsecure(),
  () => {
    console.log("✅ gRPC server running at http://0.0.0.0:50051");
    server.start();
  }
);