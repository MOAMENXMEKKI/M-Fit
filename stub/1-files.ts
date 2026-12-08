import { useState } from 'react';
export function useLocalState(_k: string, initial: any) {
    const [v, sv] = useState<any>(initial);
    return [v, sv, { ready: true, message: '' }];
}
export const useFileContext = () => ({ isOwnerUser: false });
export const FileRouter = ({ children }: any) => children;
