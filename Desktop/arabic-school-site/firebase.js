const firebaseConfig = {

apiKey: "YOURKEY",

authDomain: "YOURDOMAIN",

projectId: "YOURID",

};

firebase.initializeApp(firebaseConfig);

const db = firebase.firestore();