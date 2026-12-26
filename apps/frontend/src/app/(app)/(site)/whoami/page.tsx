export const dynamic = 'force-dynamic';
import { Metadata } from 'next';
import { WhoAmIComponent } from '@gitroom/frontend/components/channel-sets/channel.sets.component';
export const metadata: Metadata = {
  title: 'whoami',
  description: '',
};
export default async function Index() {
  return <WhoAmIComponent />;
}
