"use client";

import FormModal from "@components/FormModal";
import { Button, Card, Popconfirm, Skeleton } from "antd";
import axios from "axios";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function ReadByIdPage() {
  const { id } = useParams();
  const [serie, setSerie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editOpen, setEditOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    async function buscarSerie() {
      try {
        const response = await axios.get(`/api/series/${id}`);
        setSerie(response.data);
      } catch (error) {
        toast.error("Série não encontrada.", { id: "read-id" });
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    buscarSerie();
  }, [id]);

  const handleUpdate = async (values) => {
    setSaving(true);

    try {
      await axios.put(`/api/series/${id}`, values);
      setSerie({ ...serie, ...values });
      setEditOpen(false);
      toast.success("Série atualizada com sucesso.", { id: "update-success" });
    } catch (error) {
      toast.error("Erro ao atualizar série.", { id: "update-error" });
      console.error(error);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);

    try {
      await axios.delete(`/api/series/${id}`);
      setSerie(null);
      toast.success("Série deletada com sucesso.", { id: "delete-success" });
    } catch (error) {
      toast.error("Erro ao deletar série.", { id: "delete-error" });
      console.error(error);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <main>
      <h2>Get By Id - read{serie && `: - ${serie.title}`}</h2>
      <p>
        O navegador busca, edita e exclui pelo /api/series/[id] (nosso
        route.js); o servidor fala com a API usando a api-key privada.
      </p>

      <p>
        Abra o DevTools - Network: aparece a série (GET/PUT/DELETE), sem
        x-api-key.
      </p>

      {loading ? (
        <div className="skeleton">
          <Skeleton active />
        </div>
      ) : (
        serie && (
          <>
            <Card title={serie.title}>
              <p>Gênero: {serie.genero}</p>
              <p>Plataforma: {serie.plataforma}</p>
              <p>Temporadas: {serie.numero_temporadas}</p>
              <p>Ano do lançamento: {serie.ano_lancamento}</p>
            </Card>

            <div className="actions">
              <Button type="primary" onClick={() => setEditOpen(true)}>
                Editar
              </Button>
              <Popconfirm
                title="Excluir série?"
                description="Esta ação não pode ser desfeita."
                onConfirm={handleDelete}
                okButtonProps={{ loading: deleting }}
                okText="Excluir"
                cancelText="Cancelar"
              >
                <Button danger>Excluir</Button>
              </Popconfirm>
            </div>

            <FormModal
              openModal={editOpen}
              serie={serie}
              confirmLoading={saving}
              onSubmit={handleUpdate}
              onCancel={() => setEditOpen(false)}
            />
          </>
        )
      )}
    </main>
  );
}
