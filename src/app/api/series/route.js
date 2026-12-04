
import axios from 'axios';
import { NextResponse } from 'next/server';

export async function GET() {
    try {
        const url = process.env.API_URL_HARRY;

        console.log('URL utilizada:', url);

        if (!url) {
            throw new Error('API_URL_HARRY não está configurada');
        }

        const resp = await axios.get(url);

        console.log('Status da API externa:', resp.status);

        return NextResponse.json(resp.data);

    } catch (error) {
        console.error('ERRO NA API:', error.message);
        console.error('STATUS:', error.response?.status);
        console.error('RESPOSTA:', error.response?.data);

        return NextResponse.json(
            {
                message: error.message,
                status: error.response?.status || 500
            },
            { status: error.response?.status || 500 }
        );
    }
}
