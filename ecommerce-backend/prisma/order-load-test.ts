import axios from "axios";

const BASE_URL = "http://localhost:5000/orders";
const LOGIN_URL = "http://localhost:5000/auth/login";

interface OrderResult {
  userEmail: string;
  id: number;
  status?: number;
  error?: string;
}

const users = Array.from({ length: 100 }, (_, i) => ({
  email: `user${i + 1}@example.com`,
  password: "123456",
}));

// === Cache des tokens pour chaque utilisateur ===
const tokenCache: Map<string, string> = new Map();

async function getAuthToken(email: string, password: string): Promise<string | null> {
  if (tokenCache.has(email)) {
    return tokenCache.get(email)!;
  }

  try {
    const response = await axios.post(LOGIN_URL, { email, password });
    const token = response.data.access_token;
    tokenCache.set(email, token);
    return token;
  } catch (err: any) {
    console.error(`Impossible de se connecter pour ${email}: ${err.response?.status || err.message}`);
    return null;
  }
}

// === Fonction pour placer une commande ===
async function placeOrder(user: typeof users[0], index: number): Promise<OrderResult> {
  try {
    const token = await getAuthToken(user.email, user.password);
    if (!token) throw new Error("Token non récupéré");

    const res = await axios.post(
      BASE_URL,
      { items: [{ productId: 1, name: `Produit ${index + 1}`, qty: 1, price: 50 }] },
      { headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" } }
    );

    console.log(`Commande utilisateur ${user.email} réussie (status ${res.status})`);
    return { userEmail: user.email, id: index + 1, status: res.status };

  } catch (err: any) {
    console.error(`Commande utilisateur ${user.email} échouée: ${err.response?.status || err.message}`);
    return { userEmail: user.email, id: index + 1, error: err.response?.status || err.message };
  }
}

// === File d'attente (queue) pour limiter les requêtes simultanées ===
async function processQueue<T>(tasks: (() => Promise<T>)[], concurrency: number = 10): Promise<T[]> {
  const results: T[] = [];
  const executing: Promise<void>[] = [];

  for (const task of tasks) {
    const p = task().then(result => { 
      results.push(result); 
    });
    executing.push(p);

    if (executing.length >= concurrency) {
      await Promise.race(executing);
      // Retire les promesses terminées
      executing.splice(0, executing.length, ...executing.filter(e => !e['fulfilled']));
    }
  }

  await Promise.all(executing);
  return results;
}

// === Test de charge avec cache et file d’attente ===
async function testOrderLoadSimultaneous() {
  console.log("Démarrage de la création des commandes pour 100 utilisateurs...");

  const tasks = users.map((user, index) => () => placeOrder(user, index));

  const results = await processQueue(tasks, 10); // 10 commandes en simultané max

  const success = results.filter(r => !r.error).length;
  const failed = results.filter(r => r.error).length;

  console.log(`Commandes réussies : ${success}`);
  console.log(`Commandes échouées : ${failed}`);
  console.log("Test terminé !");
}

testOrderLoadSimultaneous().catch(err => console.error("Erreur inattendue :", err));









