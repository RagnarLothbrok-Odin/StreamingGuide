'use client';

import type { DefaultSearchDialogProps } from 'fumadocs-ui/components/dialog/search-default';
import DefaultSearchDialog from 'fumadocs-ui/components/dialog/search-default';
import { RootProvider } from 'fumadocs-ui/provider/next';
import type { ReactNode } from 'react';

function SearchDialog(props: DefaultSearchDialogProps) {
    return <DefaultSearchDialog {...props} api="/api/search.json" type="static" />;
}

export function Providers({ children }: { children: ReactNode }) {
    return (
        <RootProvider search={{ SearchDialog }} theme={{ enabled: false }}>
            {children}
        </RootProvider>
    );
}
