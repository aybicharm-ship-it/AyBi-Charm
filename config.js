// config.js
const { Client, Account, Databases, Storage, ID, Query } = Appwrite;

const client = new Client()
    .setEndpoint('https://fra.cloud.appwrite.io/v1')
    .setProject('694be7bc001a59ef9b9d');

const databases = new Databases(client);
const storage = new Storage(client);
const account = new Account(client);

const DATABASE_ID = '694be7f30000fd6ba895';
const COLLECTION_ID = 'products';
const BUCKET_ID = '694be98a001e516cc985';