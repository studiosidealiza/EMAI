import Shell from '@/components/Shell';
import Workshops from '@/components/Workshops';
import { PageIntro } from '@/components/ui';
import { pageData } from '@/lib/data';
export const dynamic = 'force-dynamic';
export const metadata = { title: 'Oficinas' };
export default async function WorkshopsPage() {
  const data=await pageData();
  return <Shell content={data.content}><PageIntro title="Oficinas"><span>Escolha a data e informe os dados do encontro. A equipe EMAI verifica a disponibilidade e responde por e-mail. Se houver vagas extras, elas ficam abertas à comunidade após a aprovação.</span></PageIntro><Workshops initialWorkshops={data.workshops} available={data.available}/></Shell>;
}
