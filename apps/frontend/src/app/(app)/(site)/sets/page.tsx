export const dynamic = 'force-dynamic';
import { Metadata } from 'next';
import { ChannelSetsComponent } from '@gitroom/frontend/components/channel-sets/channel.sets.component';
export const metadata: Metadata = {
  title: 'Bộ kênh',
  description: '',
};
export default async function Index() {
  return <ChannelSetsComponent />;
}
