// db.js
// Cloudant connection helper (replaces old MongoDB connect)

const { CloudantV1 } = require('@ibm-cloud/cloudant');
const { IamAuthenticator } = require('ibm-cloud-sdk-core');
require('dotenv').config();

let cloudantClient = null;

const connectDB = async () => {
  if (cloudantClient) {
    return cloudantClient;
  }

  const { CLOUDANT_URL, CLOUDANT_APIKEY } = process.env;

  if (!CLOUDANT_URL || !CLOUDANT_APIKEY) {
    throw new Error('CLOUDANT_URL or CLOUDANT_APIKEY is not set in .env');
  }

  const authenticator = new IamAuthenticator({ apikey: CLOUDANT_APIKEY });

  const client = CloudantV1.newInstance({ authenticator });
  client.setServiceUrl(CLOUDANT_URL);

  console.log('✅ Connected to Cloudant');
  cloudantClient = client;
  return client;
};

module.exports = connectDB;
