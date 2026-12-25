export const dynamic = 'force-dynamic';
import { Metadata } from 'next';
import { VideoStylesComponent } from '@gitroom/frontend/components/video-styles/video.styles.component';
import { isGeneralServerSide } from '@gitroom/helpers/utils/is.general.server.side';
export const metadata: Metadata = {
  title: `${isGeneralServerSide() ? 'Postiz' : 'Gitroom'} Video Styles`,
  description: '',
};
export default async function Index() {
  return <VideoStylesComponent />;
}
