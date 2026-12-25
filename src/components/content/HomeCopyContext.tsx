import { createContext, useContext } from 'react';
import type { ReactNode } from 'react';
import { usePublic } from '../../services/publicCms';
import type { PublicPage } from '../../services/publicCms';
import { HOME_SECTIONS, resolveCopy } from './homeCopy';
const PageContext=createContext<PublicPage|null>(null);
export function HomeCopyProvider({children}:{children:ReactNode}){
  const {data}=usePublic<PublicPage>('pages/home');
  return <PageContext.Provider value={data}>{children}</PageContext.Provider>;
}
export function useHomepage(){return useContext(PageContext);}
export function useHomeCopy(id:string){
  const data=useHomepage();
  const section=HOME_SECTIONS.find(s=>s.id===id);
  return section?resolveCopy(section,data?.sections):{};
}
