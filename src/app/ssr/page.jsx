"use client";

import { useEffect, useState } from "react";
import { Card, Button, Input, Skeleton, Empty, message } from "antd";

const STORAGE_KEY = "harry-potter";

export default function GetPage() {
  const [harry, setHarry] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busca, setBusca] = useState("");

  // READ: verifica LocalStorage antes de consultar a API
  useEffect(() => {
    async function carregarPersonagens() {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);

        if (saved !== null) {
          const dados = JSON.parse(saved);

          if (!Array.isArray(dados)) {
            throw new Error("LocalStorage inválido");
          }

          setHarry(dados);

          console.log("Dados carregados do LocalStorage");

          return;
        }

        // Só consulta a API se não existir LocalStorage
        const resp = await fetch("/api/harry");

        if (!resp.ok) {
          throw new Error(`Erro HTTP: ${resp.status}`);
        }

        const data = await resp.json();

        if (!Array.isArray(data)) {
          throw new Error("A API não retornou um array");
        }

        const personagens = data.map((item) => ({
          ...item,
          id: item.id || crypto.randomUUID(),
        }));

        localStorage.setItem(STORAGE_KEY, JSON.stringify(personagens));

        setHarry(personagens);

        message.success("Personagens carregados da API!");
      } catch (error) {
        console.error("Erro ao carregar:", error);

        message.error(error.message);
      } finally {
        setLoading(false);
      }
    }

    carregarPersonagens();
  }, []);

  const personagensFiltrados = harry.filter((item) =>
    item.name?.toLowerCase().includes(busca.toLowerCase()),
  );

  return (
    <main style={{ padding: 24 }}>
      <h1>Personagens de Harry Potter</h1>

      <p>Total de personagens: {personagensFiltrados.length}</p>

      <Input
        placeholder="Buscar bruxo pelo nome..."
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
        allowClear
        style={{ marginBottom: 24, maxWidth: 400 }}
      />

      {loading ? (
        <Skeleton active />
      ) : personagensFiltrados.length === 0 ? (
        <Empty description="Nenhum personagem encontrado" />
      ) : (
        personagensFiltrados.map((item) => (
          <Card key={item.id} title={item.name} style={{ marginBottom: 16 }}>
            {item.image && (
              <img
                src={item.image}
                alt={item.name}
                width={150}
                style={{
                  borderRadius: 8,
                  marginBottom: 12,
                }}
              />
            )}

            <p>Espécie: {item.species}</p>
            <p>Gênero: {item.gender}</p>
            <p>Casa: {item.house}</p>
            <p>Data de nascimento: {item.dateOfBirth}</p>
            <p>Ano de nascimento: {item.yearOfBirth}</p>
            <p>É bruxo? {item.wizard ? "Sim" : "Não"}</p>
            <p>Linhagem: {item.ancestry}</p>
            <p>Cor dos olhos: {item.eyeColour}</p>
            <p>Cor do cabelo: {item.hairColour}</p>
            <p>Patrono: {item.patronus}</p>
            <p>Ator: {item.actor}</p>
            <p>Está vivo? {item.alive ? "Sim" : "Não"}</p>
          </Card>
        ))
      )}
    </main>
  );
}
