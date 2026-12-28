import { createContext, useContext, useCallback } from 'react';
import type { ReactNode } from 'react';
import { usePublic } from '../../services/publicCms';
import type { PublicPage } from '../../services/publicCms';
import { GLOBAL_SECTIONS, resolveCopy } from './homeCopy';
const GlobalContext=createContext<PublicPage|null>(null);
export function GlobalCopyProvider({children}:{children:ReactNode}){const {data}=usePublic<PublicPage>('pages/website-global');return <GlobalContext.Provider value={data}>{children}</GlobalContext.Provider>;}
export function GlobalDraftProvider({children,page}:{children:ReactNode;page:PublicPage}){return <GlobalContext.Provider value={page}>{children}</GlobalContext.Provider>;}
export function useGlobalCopy(id:string){const data=useContext(GlobalContext);return useCallback((key:string)=>{const section=GLOBAL_SECTIONS.find(s=>s.id===id);return section?resolveCopy(section,data?.sections)[key]??'':'';},[data,id]);}
export function safeContentLink(value:string){if(/^(?:\/(?![\/])|#)[^\\\s]*$/.test(value))return value;if(/^mailto:[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(value))return value;try{const u=new URL(value);if(u.protocol==='https:'&&!u.username&&!u.password)return u.href;}catch{}return '#';}
