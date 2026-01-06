import { initializeApp, cert } from "firebase-admin/app";
import serviceAccount from "./zap-mais-94992c361ee2.json" assert { type: "json" };
// Inicializa o SDK do Firebase Admin
initializeApp({
  credential: cert(serviceAccount),
});
