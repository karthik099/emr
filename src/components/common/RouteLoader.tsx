'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Loader from './Loader';

export default function RouteLoader() {
    const pathname = usePathname();
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        setLoading(true);
        const timeout = setTimeout(() => setLoading(false), 500); // adjust time as needed
        return () => clearTimeout(timeout);
    }, [pathname]);

    return loading ? <Loader /> : null;
}
