'use client';

import FormModal from "@/components/FormModal";
import axios from "axios";
import {useParams} from "next/navigation";
import {useEffect, useState} from "react";
import toast from "react-hot-toast";

export default function ReadByIdPage() {
    const { id } = useParams();
    const [series, setSeries] = useState(null);
    const [loading, setLoading] = useState(true);
    const [editOpen, setEditOpen] = useState(false);
    const [deleteOpen, setDeleteOpen] = useState(false);
    const [saving, setSaving] = useState(false);
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        async function buscarSerie() {
            try {
                const response = await axios.get(`api/series/${id}`);
                setSeries(response.data);
            } catch (error) {
                toast.error('Série não encontrada.', {id: 'read-id'});
                console.log(error);
            } finally {
                    setLoading(false);
                }
        }

        buscarSerie();
    }, [id]);

    return (
        <div>page</div>
         )
     }