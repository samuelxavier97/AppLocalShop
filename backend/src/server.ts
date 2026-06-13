import express from "express";
import cors from "cors";
import admin from "firebase-admin";
import { readFileSync } from "fs";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const serviceAccount = JSON.parse(
  readFileSync(new URL("../firebase-key.json", import.meta.url), "utf-8")
);

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const db = admin.firestore();

// --- Lojas ---

app.post("/lojas", async (req, res) => {
  try {
    const { nome, categoria, imagem, distancia, descricao } = req.body;

    if (!nome || !categoria || !distancia) {
      return res.status(400).json({ error: "Campos obrigatórios ausentes: nome, categoria e distancia." });
    }

    const novaLoja = {
      nome,
      categoria,
      imagem: imagem || "https://via.placeholder.com/150",
      distancia,
      descricao: descricao || "",
    };

    const docRef = await db.collection("lojas").add(novaLoja);

    return res.status(201).json({ id: docRef.id, ...novaLoja });
  } catch (error) {
    console.error("Erro ao cadastrar loja:", error);
    return res.status(500).json({ error: "Erro ao salvar a loja no banco." });
  }
});

app.get("/lojas", async (_req, res) => {
  try {
    const snapshot = await db.collection("lojas").get();
    const lojas: any[] = [];

    snapshot.forEach((doc) => {
      lojas.push({ id: doc.id, ...doc.data() });
    });

    return res.status(200).json(lojas);
  } catch (error) {
    console.error("Erro ao buscar lojas:", error);
    return res.status(500).json({ error: "Erro ao buscar as lojas do banco." });
  }
});

app.put("/lojas/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { nome, categoria, imagem, distancia, descricao } = req.body;

    const docRef = db.collection("lojas").doc(id);
    const doc = await docRef.get();

    if (!doc.exists) {
      return res.status(404).json({ error: "Loja não encontrada." });
    }

    const atualizacao: Record<string, any> = {};
    if (nome !== undefined) atualizacao.nome = nome;
    if (categoria !== undefined) atualizacao.categoria = categoria;
    if (imagem !== undefined) atualizacao.imagem = imagem;
    if (distancia !== undefined) atualizacao.distancia = distancia;
    if (descricao !== undefined) atualizacao.descricao = descricao;

    await docRef.update(atualizacao);

    const nomeFinal = nome || doc.data()?.nome;
    return res.json({
      id,
      message: `Loja "${nomeFinal}" atualizada com sucesso.`,
      ...atualizacao,
    });
  } catch (error) {
    console.error("Erro ao atualizar loja:", error);
    return res.status(500).json({ error: "Erro ao atualizar a loja." });
  }
});

app.delete("/lojas/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const docRef = db.collection("lojas").doc(id);
    const doc = await docRef.get();

    if (!doc.exists) {
      return res.status(404).json({ error: "Loja não encontrada." });
    }

    const nomeLoja = doc.data()?.nome;
    await docRef.delete();

    return res.json({ message: `Loja "${nomeLoja}" removida com sucesso.` });
  } catch (error) {
    console.error("Erro ao deletar loja:", error);
    return res.status(500).json({ error: "Erro ao deletar a loja." });
  }
});

app.get("/seed", async (_req, res) => {
  const lojas = [
    { nome: "Padaria Central", categoria: "Alimentação", imagem: "https://picsum.photos/300/200?1", distancia: "1 km", descricao: "Padaria" },
    { nome: "Mercado Econômico", categoria: "Mercado", imagem: "https://picsum.photos/300/200?2", distancia: "2 km", descricao: "Mercado" },
    { nome: "Farmácia Saúde", categoria: "Farmácia", imagem: "https://picsum.photos/300/200?3", distancia: "800 m", descricao: "Farmácia" },
    { nome: "Tech Store", categoria: "Tecnologia", imagem: "https://picsum.photos/300/200?4", distancia: "3 km", descricao: "Eletrônicos" },
    { nome: "Café do Bairro", categoria: "Cafeteria", imagem: "https://picsum.photos/300/200?5", distancia: "500 m", descricao: "Café" }
  ];

  for (const loja of lojas) {
    await db.collection("lojas").add(loja);
  }

  res.json({ sucesso: true });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
