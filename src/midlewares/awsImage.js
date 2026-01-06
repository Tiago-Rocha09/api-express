import AWS from "aws-sdk";
import Promisse from "bluebird";

const imageUpload = async (base64, userId) => {
  AWS.config.setPromisesDependency(Promisse);
  AWS.config.update({
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    region: "us-west-1",
  });

  const s3 = new AWS.S3();
  const base64Data = new Buffer.from(
    base64.replace(/^data:image\/\w+;base64,/, ""),
    "base64"
  );
  const type = base64.split(";")[0].split("/")[1];
  let randomicKey = geraStringAleatoria(10);
  const name = userId + "-" + randomicKey + type;

  const params = {
    Bucket: process.env.AWS_BUCKET_NAME,
    Key: `eventos/${name}`, // type is not required
    Body: base64Data,
    ACL: "bucket-owner-full-control",
    ContentEncoding: "base64", // required
    ContentType: `image/${type}`, // required. Notice the back ticks
  };

  try {
    const { Location, Key } = await s3.upload(params).promise();
    return "https://" + process.env.AWS_BUCKET_NAME + "/" + Key;
  } catch (error) {
    console.log(error);
    return false;
  }
};

function geraStringAleatoria(tamanho) {
  var stringAleatoria = "";
  var caracteres =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  for (var i = 0; i < tamanho; i++) {
    stringAleatoria += caracteres.charAt(
      Math.floor(Math.random() * caracteres.length)
    );
  }
  return stringAleatoria;
}

export { imageUpload };
