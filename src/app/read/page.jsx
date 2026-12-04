import HarryList from '@/components/HarryListLinkSSR';
import { Skeleton } from 'antd';
import { Suspense } from 'react';

export default function page() {
    return (
        <main>
            <h2>Get - Read</h2>
            <p>
                Abra o Devtools - Network: a chamada à API não aparece. Clique numa série para buscá-la pelo ID.
            </p>
            <Suspense
                fallback={
                    <div className="skeleton">
                        <Skeleton active />
                    </div>
                }>
                <HarryList />
            </Suspense>
        </main>
    );
}