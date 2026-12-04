'use client';

import {useEffect, useState} from 'react';

export default function OfflinePage() {
    const [harry, setHarry] = useState([]);

    useEffect(() => {
        const storedHarry = sessionStorage.getItem('bruxos');
        setHarry(storedHarry ? JSON.parse(storedHarry) : []);
    }, []);

    return (
        <main>
            <h2>GET - Offline</h2>
            <p>SessionStorage e nunca chama(fetch/axios) a API.</p>
            <ul>
                {harry.map((item) => (
                    <li key={item.id}>{item.title}</li>
                ))}
            </ul>
        </main>
    )
}
