export const dynamic = 'force-dynamic';
import { Metadata } from 'next';
import { VoicesComponent } from '@gitroom/frontend/components/voices/voices.component';
import { isGeneralServerSide } from '@gitroom/helpers/utils/is.general.server.side';
export const metadata: Metadata = {
  title: `${isGeneralServerSide() ? 'Postiz' : 'Gitroom'} Voices`,
  description: '',
};
export default async function Index() {
  return <VoicesComponent />;
}
