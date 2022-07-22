import { initializeApp } from "firebase/app";
// yang harus di import buat upload file
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";

const firebaseConfig = {
    apiKey: "AIzaSyAcBKVmHJ8gLpUaadTrzQkUwEfgoU7gYaQ",
    authDomain: "queueless-e16aa.firebaseapp.com",
    databaseURL: "https://queueless-e16aa-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "queueless-e16aa",
    storageBucket: "queueless-e16aa.appspot.com",
    messagingSenderId: "61346772653",
    appId: "1:61346772653:web:67fce0a9f481d7efa5b824",
    measurementId: "G-8QFNDT8RL0"
  };
  const app = initializeApp(firebaseConfig)
  export const storage = getStorage(app)

