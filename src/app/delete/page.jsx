import { Button} from 'antd';
import Link from 'next/link';

export default function DeletePlaceHolder() {
    return (
        <main>
            <h2> Página que depende da seleção do bruxo pelo usuário</h2>
            <p>Vá para o card Get - Read e selecione o bruxo desejada.</p>
            <Link href="/read">
                <Button type="primary">Ir para Get - Read</Button>
            </Link>
        </main>
    )
}