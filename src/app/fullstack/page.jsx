'use client';

import {Skeleton} from 'antd';
import axios from 'axios';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

export default function ReadPage() {
    const [harry, setHarry] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function buscarHarry() {
            try {
                const resp = await axios.get('/api/harry?limit=50');
                setHarry(resp.data.data);
                toast.success('Bruxos carregados!', {id: 'read' });
            } catch (error) {
                toast.error('Erro ao buscar bruxos', {id: 'read' });
            } finally {
                setLoading(false);
            }
        }

        buscarHarry();
    }, []);

    return (
        <main>
            <h2>Read</h2>
            <p>Buscando bruxos via /api/harry (nossa API route.js), que fala com a Codeverse direto do servidor.</p>
           
           {loading ? (
                <div className={"skeleton"}>
                <Skeleton active />
                </div>
            ) : (
                <ul>
                    {harry.map((item) => (
                        <li key={item.id}>{item.title}</li>
                    ))}
                </ul>
            )}
        </main>
    );
}