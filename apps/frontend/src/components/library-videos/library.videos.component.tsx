'use client';

import React, { FC, useCallback, useMemo, useState } from 'react';
import useSWR from 'swr';
import clsx from 'clsx';
import { useFetch } from '@gitroom/helpers/utils/custom.fetch';
import { Button } from '@gitroom/react/form/button';
import { Input } from '@gitroom/react/form/input';
import { Select } from '@gitroom/react/form/select';
import { useToaster } from '@gitroom/react/toaster/toaster';
import { deleteDialog } from '@gitroom/react/helpers/delete.dialog';
import { useT } from '@gitroom/react/translation/get.transation.service.client';
import { useModals } from '@gitroom/frontend/components/layout/new-modal';
import { useIntegrationList } from '@gitroom/frontend/components/launches/helpers/use.integration.list';
import { useVideoStyles } from '@gitroom/frontend/components/video-styles/video.styles.component';
import { videoStylesList } from '@gitroom/frontend/components/video-styles/video.styles.list';

interface LibraryVideoPost {
  id: string;
  integrationId: string;
  state: string;
  publishDate: string;
  releaseURL?: string;
}

interface LibraryVideo {
  id: string;
  title: string;
  style?: string;
  path?: string;
  originalSizeKb: number;
  sizeKb: number;
  duration: number;
  width: number;
  height: number;
  status: string;
  error?: string;
  storageClass: string;
  archivedAt?: string;
  createdAt: string;
  posts: LibraryVideoPost[];
}

interface LibraryVideosResponse {
  videos: LibraryVideo[];
  archive: boolean;
}

const useLibraryVideos = () => {
  const fetch = useFetch();

  const load = useCallback(async () => {
    return (await fetch('/library-videos')).json() as Promise<LibraryVideosResponse>;
  }, []);

  return useSWR('library-videos', load, {
    revalidateOnFocus: false,
    revalidateOnMount: true,
    fallbackData: { videos: [], archive: false },
    // a video that is being compressed is polled until it is ready
    refreshInterval: (data) =>
      data?.videos?.some((p) => p.status === 'processing') ? 5000 : 0,
  });
};

const useStyleOptions = () => {
  const { data } = useVideoStyles();

  return useMemo(
    () => [
      ...(data?.custom || []).map((p) => ({ id: p.id, name: p.name })),
      ...videoStylesList.map((p) => ({ id: p.id, name: p.name })),
    ],
    [data]
  );
};

const formatSize = (kb: number) =>
  kb >= 1024 * 1024
    ? `${(kb / 1024 / 1024).toFixed(2)} GB`
    : `${(kb / 1024).toFixed(1)} MB`;

const formatDuration = (seconds: number) =>
  seconds
    ? `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
    : '';

const formatDate = (date: string) =>
  new Date(date).toLocaleString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });

// one status for the whole video, from the posts that carry it
const videoStatus = (video: LibraryVideo) => {
  if (video.status !== 'ready') {
    return video.status;
  }
  if (video.posts.some((p) => p.state === 'QUEUE')) {
    return 'scheduled';
  }
  if (video.posts.some((p) => p.state === 'PUBLISHED')) {
    return 'posted';
  }
  if (video.posts.some((p) => p.state === 'ERROR')) {
    return 'error';
  }
  return 'waiting';
};

const statusTone: Record<string, string> = {
  processing: 'border-[#FDB022] text-[#FDB022]',
  failed: 'border-[#F97066] text-[#F97066]',
  error: 'border-[#F97066] text-[#F97066]',
  scheduled: 'border-[#53B1FD] text-[#53B1FD]',
  posted: 'border-[#32D583] text-[#32D583]',
  waiting: 'border-newTableBorder text-textItemBlur',
};

const Badge: FC<{ className?: string; children: React.ReactNode }> = ({
  className,
  children,
}) => (
  <span
    className={clsx(
      'inline-flex items-center min-h-[22px] py-[2px] px-[8px] rounded-[6px] text-[11px] leading-[1.3] font-[600] border',
      className
    )}
  >
    {children}
  </span>
);

const AddEditLibraryVideo: FC<{
  data?: LibraryVideo;
  reload: () => void;
}> = ({ data, reload }) => {
  const fetch = useFetch();
  const modal = useModals();
  const toaster = useToaster();
  const t = useT();
  const styles = useStyleOptions();
  const [title, setTitle] = useState(data?.title || '');
  const [style, setStyle] = useState(data?.style || '');
  const [file, setFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);

  const submit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (!title.trim() || (!data && !file)) {
        return;
      }
      setSaving(true);
      const body = new FormData();
      body.append('title', title.trim());
      if (style) {
        body.append('style', style);
      }
      if (file) {
        body.append('file', file);
      }
      const response = data
        ? await fetch(`/library-videos/${data.id}`, {
            method: 'PUT',
            body: JSON.stringify({ title: title.trim(), style }),
          })
        : await fetch('/library-videos/upload', {
            method: 'POST',
            body,
          });
      setSaving(false);
      if (!response.ok) {
        toaster.show(
          t('library_video_save_failed', 'Chưa lưu được video'),
          'warning'
        );
        return;
      }
      reload();
      modal.closeAll();
      toaster.show(
        data
          ? t('library_video_saved', 'Đã lưu video')
          : t(
              'library_video_uploaded',
              'Đã nhận video, máy đang nén rồi đưa vào kho'
            ),
        'success'
      );
    },
    [title, style, file, data]
  );

  return (
    <form onSubmit={submit} className="flex flex-col gap-[16px]">
      {!data && (
        <div className="flex flex-col gap-[6px]">
          <label htmlFor="library-video-file" className="text-[14px]">
            {t('library_video_file', 'File video (máy tự nén trước khi lưu)')}
          </label>
          <input
            id="library-video-file"
            type="file"
            accept="video/*"
            className="text-[14px] file:me-[12px] file:h-[40px] file:px-[16px] file:rounded-[8px] file:border-0 file:bg-btnPrimary file:text-white file:font-[600] file:cursor-pointer"
            onChange={(e) => {
              const picked = e.target.files?.[0] || null;
              setFile(picked);
              if (picked && !title.trim()) {
                setTitle(picked.name.replace(/\.[^.]+$/, ''));
              }
            }}
          />
        </div>
      )}
      <Input
        label="Tên video"
        translationKey="library_video_title"
        name="title"
        value={title}
        disableForm={true}
        maxLength={200}
        onChange={(e) => setTitle(e.target.value)}
      />
      <Select
        label="Phong cách dựng"
        translationKey="library_video_style"
        name="style"
        value={style}
        disableForm={true}
        onChange={(e) => setStyle(e.target.value)}
      >
        <option value="">
          {t('library_video_no_style', 'Chưa chốt kiểu')}
        </option>
        {styles.map((p) => (
          <option key={p.id} value={p.id}>
            {p.name}
          </option>
        ))}
      </Select>
      <div className="flex gap-[8px] justify-end">
        <Button type="button" secondary onClick={() => modal.closeAll()}>
          {t('cancel', 'Cancel')}
        </Button>
        <Button
          type="submit"
          disabled={!title.trim() || (!data && !file)}
          loading={saving}
        >
          {data
            ? t('save', 'Save')
            : t('library_video_upload', 'Tải lên kho')}
        </Button>
      </div>
    </form>
  );
};

const VideoPreview: FC<{ video: LibraryVideo }> = ({ video }) => {
  const t = useT();
  // reading an archived file is billed, so it only loads when asked for
  const [open, setOpen] = useState(video.storageClass !== 'archive');

  if (!video.path) {
    return (
      <div className="w-full aspect-video bg-newColColor flex items-center justify-center text-center text-[13px] text-textItemBlur font-[600] p-[12px]">
        {video.status === 'failed'
          ? t('library_video_failed', 'Không xử lý được file này')
          : t('library_video_processing', 'Đang nén và đưa vào kho…')}
      </div>
    );
  }

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="w-full aspect-video bg-newColColor flex items-center justify-center text-center text-[13px] text-textItemBlur font-[600] p-[12px] hover:text-textItemFocused transition-colors"
      >
        {t('library_video_open_archived', 'Đã lưu trữ · bấm để xem')}
      </button>
    );
  }

  return (
    <video
      src={video.path}
      preload="metadata"
      controls
      className="w-full aspect-video bg-black"
    />
  );
};

export const LibraryVideosComponent: FC = () => {
  const fetch = useFetch();
  const modal = useModals();
  const toaster = useToaster();
  const t = useT();
  const { data: integrations } = useIntegrationList();
  const { data, mutate } = useLibraryVideos();
  const styles = useStyleOptions();

  const [tab, setTab] = useState('all');
  const [query, setQuery] = useState('');

  const videos = useMemo(() => data?.videos || [], [data]);

  const channels = useMemo(
    () => (integrations || []).filter((p: any) => !p.disabled),
    [integrations]
  );

  const tabs = useMemo(
    () =>
      [
        ['all', t('library_videos_all', 'Tất cả')],
        ['waiting', t('library_videos_waiting', 'Chờ đăng')],
        ['scheduled', t('library_videos_scheduled', 'Đã lên lịch')],
        ['posted', t('library_videos_posted', 'Đã đăng')],
        ['archive', t('library_videos_archived', 'Đã lưu trữ')],
        ['processing', t('library_videos_processing', 'Đang nén')],
        ['problem', t('library_videos_problem', 'Lỗi')],
      ].map(([key, label]) => ({
        key,
        label,
        total: videos.filter((p) =>
          key === 'all'
            ? true
            : key === 'archive'
            ? p.storageClass === 'archive'
            : key === 'problem'
            ? ['failed', 'error'].includes(videoStatus(p))
            : videoStatus(p) === key
        ).length,
      })),
    [videos]
  );

  const rows = useMemo(() => {
    const search = query.trim().toLowerCase();
    return videos.filter(
      (p) =>
        (tab === 'all' ||
          (tab === 'archive'
            ? p.storageClass === 'archive'
            : tab === 'problem'
            ? ['failed', 'error'].includes(videoStatus(p))
            : videoStatus(p) === tab)) &&
        (!search || p.title.toLowerCase().includes(search))
    );
  }, [videos, tab, query]);

  const totals = useMemo(() => {
    const ready = videos.filter((p) => p.status === 'ready');
    return {
      stored: ready.reduce((all, p) => all + p.sizeKb, 0),
      saved: ready.reduce(
        (all, p) => all + Math.max(0, p.originalSizeKb - p.sizeKb),
        0
      ),
      archived: ready.filter((p) => p.storageClass === 'archive').length,
    };
  }, [videos]);

  const statusLabel = useCallback(
    (key: string) =>
      ((
        {
          processing: t('library_videos_processing', 'Đang nén'),
          failed: t('library_video_failed_short', 'Lỗi xử lý'),
          error: t('library_video_error', 'Đăng lỗi'),
          scheduled: t('library_videos_scheduled', 'Đã lên lịch'),
          posted: t('library_videos_posted', 'Đã đăng'),
          waiting: t('library_videos_waiting', 'Chờ đăng'),
        } as Record<string, string>
      )[key]),
    []
  );

  const addEditVideo = useCallback(
    (video?: LibraryVideo) => () => {
      modal.openModal({
        title: video
          ? t('library_video_edit', 'Sửa video')
          : t('library_video_add', 'Thêm video vào kho'),
        withCloseButton: true,
        children: <AddEditLibraryVideo data={video} reload={mutate} />,
      });
    },
    [mutate]
  );

  const deleteVideo = useCallback(
    (video: LibraryVideo) => async () => {
      if (
        await deleteDialog(
          t(
            'library_video_delete_confirm',
            `Xoá video "${video.title}" khỏi kho? File trên kho lưu trữ cũng bị xoá, bài đã đăng trên các kênh vẫn còn.`
          )
        )
      ) {
        const response = await fetch(`/library-videos/${video.id}`, {
          method: 'DELETE',
        });
        mutate();
        toaster.show(
          response.ok
            ? t('library_video_deleted', 'Đã xoá video')
            : t('library_video_delete_failed', 'Chưa xoá được video'),
          response.ok ? 'success' : 'warning'
        );
      }
    },
    [mutate]
  );

  const copyLink = useCallback(
    (video: LibraryVideo) => async () => {
      await navigator.clipboard.writeText(video.path || '');
      toaster.show(t('library_video_copied', 'Đã chép link video'), 'success');
    },
    []
  );

  return (
    <div className="bg-newBgColorInner p-[20px] mobile:p-[12px] flex flex-1 min-w-0 flex-col gap-[16px] transition-all">
      <div className="flex items-center gap-[12px] mobile:flex-col mobile:items-start">
        <div className="flex-1 text-textItemBlur text-[14px]">
          {t(
            'library_videos_description',
            'Video dựng xong đưa vào đây. Máy nén trước khi lưu, video đã đăng hết thì tự chuyển sang lưu trữ.'
          )}
        </div>
        <Button onClick={addEditVideo()}>
          {t('library_video_add', 'Thêm video vào kho')}
        </Button>
      </div>

      <div className="grid grid-cols-4 tablet:grid-cols-2 mobile:grid-cols-2 gap-[12px]">
        {[
          [t('library_videos_count', 'Video trong kho'), String(videos.length)],
          [t('library_videos_stored', 'Đang lưu'), formatSize(totals.stored)],
          [
            t('library_videos_saved', 'Giảm được nhờ nén'),
            formatSize(totals.saved),
          ],
          [
            t('library_videos_archived', 'Đã lưu trữ'),
            data?.archive
              ? String(totals.archived)
              : t('library_videos_archive_off', 'Chưa bật'),
          ],
        ].map(([label, value]) => (
          <div
            key={label}
            className="border border-newTableBorder bg-newTableHeader rounded-[12px] p-[12px]"
          >
            <div className="text-[12px] text-textItemBlur">{label}</div>
            <div className="text-[20px] font-[600] mt-[2px]">{value}</div>
          </div>
        ))}
      </div>

      <div
        role="tablist"
        className="flex gap-[8px] overflow-x-auto pb-[4px] border-b border-newTableBorder"
      >
        {tabs.map((p) => (
          <button
            key={p.key}
            role="tab"
            type="button"
            aria-selected={tab === p.key}
            onClick={() => setTab(p.key)}
            className={clsx(
              'h-[40px] px-[12px] rounded-[8px] whitespace-nowrap text-[14px] font-[600] flex items-center gap-[6px] transition-colors hover:bg-boxFocused',
              tab === p.key
                ? 'bg-boxFocused text-textItemFocused'
                : 'text-textItemBlur'
            )}
          >
            {p.label}
            <span className="text-[12px] opacity-70">{p.total}</span>
          </button>
        ))}
      </div>

      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label={t('library_videos_search', 'Tìm video theo tên')}
        placeholder={t('library_videos_search', 'Tìm video theo tên')}
        className="h-[42px] w-[320px] mobile:w-full bg-newBgColorInner px-[16px] outline-none border-newTableBorder border rounded-[8px] text-[14px]"
      />

      {!rows.length && (
        <div className="text-center text-textItemBlur py-[40px]">
          {videos.length
            ? t('library_videos_empty_filter', 'Không có video nào khớp.')
            : t(
                'library_videos_empty',
                'Kho chưa có video. Bấm "Thêm video vào kho" để đưa video đầu tiên lên.'
              )}
        </div>
      )}

      <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-[16px]">
        {rows.map((video) => {
          const status = videoStatus(video);
          const style = styles.find((p) => p.id === video.style);
          return (
            <article
              key={video.id}
              className="flex flex-col min-w-0 overflow-hidden rounded-[12px] bg-newTableHeader border border-newTableBorder"
            >
              <VideoPreview video={video} />
              <div className="flex flex-col gap-[8px] p-[12px] flex-1">
                <div className="flex flex-wrap gap-[6px]">
                  <Badge className={statusTone[status]}>
                    {statusLabel(status)}
                  </Badge>
                  {video.storageClass === 'archive' && (
                    <Badge className="border-newTableBorder text-textItemBlur">
                      {t('library_videos_archived', 'Đã lưu trữ')}
                    </Badge>
                  )}
                </div>
                <h3 className="text-[15px] font-[600] leading-[1.3] break-words">
                  {video.title}
                </h3>
                <div className="text-[12px] text-textItemBlur">
                  {style
                    ? style.name
                    : t('library_video_no_style', 'Chưa chốt kiểu')}
                </div>
                {video.status === 'ready' && (
                  <div className="text-[12px] text-textItemBlur">
                    {[
                      formatDuration(video.duration),
                      video.width ? `${video.width}×${video.height}` : '',
                      video.sizeKb < video.originalSizeKb
                        ? `${formatSize(video.originalSizeKb)} → ${formatSize(
                            video.sizeKb
                          )}`
                        : formatSize(video.sizeKb),
                      formatDate(video.createdAt),
                    ]
                      .filter((p) => p)
                      .join(' · ')}
                  </div>
                )}
                {video.status === 'failed' && !!video.error && (
                  <div className="text-[12px] text-[#F97066]" title={video.error}>
                    {t(
                      'library_video_failed_hint',
                      'File không phải video đọc được, hoặc máy nén gặp lỗi. Xoá rồi tải lại file khác.'
                    )}
                  </div>
                )}
                {video.status === 'ready' && (
                  <div className="flex flex-col gap-[4px]">
                    {channels.map((channel: any) => {
                      const post = video.posts
                        .filter((p) => p.integrationId === channel.id)
                        .sort((a, b) =>
                          b.publishDate.localeCompare(a.publishDate)
                        )[0];
                      const text = !post
                        ? t('library_video_not_posted', 'Chưa đăng')
                        : post.state === 'PUBLISHED'
                        ? `${t('library_videos_posted', 'Đã đăng')} ${formatDate(
                            post.publishDate
                          )}`
                        : post.state === 'ERROR'
                        ? t('library_video_error', 'Đăng lỗi')
                        : post.state === 'DRAFT'
                        ? t('library_video_draft', 'Bài nháp')
                        : `${t('library_video_scheduled_at', 'Hẹn')} ${formatDate(
                            post.publishDate
                          )}`;
                      return (
                        <div
                          key={channel.id}
                          className="flex items-center gap-[6px] text-[12px] min-w-0"
                        >
                          <img
                            src={`/icons/platforms/${channel.identifier}.png`}
                            alt=""
                            className="w-[14px] h-[14px] rounded-[3px] shrink-0"
                          />
                          <span className="truncate text-textItemBlur">
                            {channel.name}
                          </span>
                          {post?.releaseURL ? (
                            <a
                              href={post.releaseURL}
                              target="_blank"
                              rel="noreferrer"
                              className="ms-auto shrink-0 underline text-[#32D583]"
                            >
                              {text}
                            </a>
                          ) : (
                            <span
                              className={clsx(
                                'ms-auto shrink-0',
                                post?.state === 'ERROR' && 'text-[#F97066]',
                                post?.state === 'QUEUE' && 'text-[#53B1FD]',
                                !post && 'text-textItemBlur'
                              )}
                            >
                              {text}
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
                {video.status !== 'processing' && (
                  <div className="flex gap-[8px] mt-auto pt-[4px]">
                    {video.status === 'ready' && (
                      <Button
                        className="flex-1 rounded-[8px]"
                        secondary
                        onClick={copyLink(video)}
                      >
                        {t('library_video_copy', 'Link')}
                      </Button>
                    )}
                    <Button
                      className="flex-1 rounded-[8px]"
                      secondary
                      onClick={addEditVideo(video)}
                    >
                      {t('edit', 'Edit')}
                    </Button>
                    <Button
                      className="flex-1 rounded-[8px]"
                      secondary
                      onClick={deleteVideo(video)}
                    >
                      {t('delete', 'Delete')}
                    </Button>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
