"use client";

import FormModal from "@components/FormModal";
import { Button, Card, Popconfirm, Skeleton } from "antd";
import axios from "axios";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function ReadByIdPage() {
  const { id } = useParams();
  const [harry, setHarry] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editOpen, setEditOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    async function buscarHarry() {
      try {
        const response = await axios.get(`/api/harry/${id}`);
        setHarry(response.data);
      } catch (error) {
        toast.error("Bruxo não encontrada.", { id: "read-id" });
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    buscarHarry();
  }, [id]);

  const handleUpdate = async (values) => {
    setSaving(true);

    try {
      await axios.put(`/api/harry/${id}`, values);
      setHarry({ ...harry, ...values });
      setEditOpen(false);
      toast.success("Bruxo atualizado com sucesso.", { id: "update-success" });
    } catch (error) {
      toast.error("Erro ao atualizar bruxo.", { id: "update-error" });
      console.error(error);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);

    try {
      await axios.delete(`/api/harry/${id}`);
      setHarry(null);
      toast.success("Bruxo deletado com sucesso.", { id: "delete-success" });
    } catch (error) {
      toast.error("Erro ao deletar bruxo.", { id: "delete-error" });
      console.error(error);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <main>
      <h2>Get By Id - read{harry && `: - ${harry.title}`}</h2>

      {loading ? (
        <div className="skeleton">
          <Skeleton active />
        </div>
      ) : (
        harry && (
          <>
            <Card title={harry.name}>
              <p>Espécie: {harry.species}</p>
              <p>Gênero: {harry.gender}</p>
              <p>Casa: {harry.house}</p>
              <p>Data de nascimento: {harry.dateOfBirth}</p>
              <p>Ano de nascimento: {harry.yearOfBirth}</p>
              <p>É bruxo? {harry.wizard ? "Sim" : "Não"}</p>
              <p>Linhagem: {harry.ancestry}</p>
              <p>Cor dos olhos: {harry.eyeColour}</p>
              <p>Cor do cabelo: {harry.hairColour}</p>
              <p>Patrono: {harry.patronus}</p>
              <p>Ator: {harry.actor}</p>
              <p>Está vivo? {harry.alive ? "Sim" : "Não"}</p>
            </Card>

            <div className="actions">
              <Button type="primary" onClick={() => setEditOpen(true)}>
                Editar
              </Button>
              <Popconfirm
                title="Excluir bruxo?"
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
              harry={harry}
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
