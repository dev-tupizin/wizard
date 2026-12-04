
'use client';

import Link from 'next/link';
import { Card } from 'antd';

export default function HarryList({ harry }) {

    return (
        <div>
            {harry.map((item) => (
                <Card
                    key={item.id}
                    title={item.name}
                    style={{ marginBottom: 16 }}
                >
                    <p>Espécie: {item.species}</p>
                    <p>Gênero: {item.gender}</p>
                    <p>Casa: {item.house}</p>
                    <p>Data de nascimento: {item.dateOfBirth}</p>
                    <p>Ano de nascimento: {item.yearOfBirth}</p>
                    <p>É bruxo? {item.wizard ? 'Sim' : 'Não'}</p>
                    <p>Linhagem: {item.ancestry}</p>
                    <p>Patrono: {item.patronus}</p>
                    <p>Ator: {item.actor}</p>

                    
                </Card>
            ))}
        </div>
    );
}
