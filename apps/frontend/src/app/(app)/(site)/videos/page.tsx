export const dynamic = 'force-dynamic';
import { Metadata } from 'next';
import { LibraryVideosComponent } from '@gitroom/frontend/components/library-videos/library.videos.component';
import { isGeneralServerSide } from '@gitroom/helpers/utils/is.general.server.side';
export const metadata: Metadata = {
  title: `${isGeneralServerSide() ? 'Postiz' : 'Gitroom'} Video Library`,
  description: '',
};
export default async function Index() {
  return <LibraryVideosComponent />;
}
