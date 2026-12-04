'use client';

import FormModal from '@/components/FormModal';
import { Button} from 'antd';
import axios from 'axios';
import { useState } from 'react';
import toast from 'react-hot-toast';

export default function CreatePage() {
    const [openModal, setOpenModal] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (values) => {
        setLoading(true);
        try {
            await axios.post('/api/harry', values);
            setOpenModal(false);
            toast.success('Bruxo criado!', {id: 'create' });
        } catch (error) {
            toast.error('Erro ao criar bruxo!', {id: 'create' });
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <main>
            <h2>Post - Create</h2>
            <p> O navegador envia o formulário (modal) para /api/harry (nosso route.js); o servidor
                </p>
                  <Button type="primary" onClick={() => setOpenModal(true)}>
                    Novo bruxo
                </Button>
                
                <FormModal
                    openModal={openModal}
                    confirmLoading={loading}
                    onSubmit={handleSubmit}
                    onCancel={() => setOpenModal(false)}
                />
        </main>
    );
}