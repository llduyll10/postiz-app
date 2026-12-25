'use client';

import React, { FC, useCallback, useMemo, useState } from 'react';
import useSWR from 'swr';
import clsx from 'clsx';
import { useFetch } from '@gitroom/helpers/utils/custom.fetch';
import { Button } from '@gitroom/react/form/button';
import { Input } from '@gitroom/react/form/input';
import { Select } from '@gitroom/react/form/select';
import { Textarea } from '@gitroom/react/form/textarea';
import { useToaster } from '@gitroom/react/toaster/toaster';
import { deleteDialog } from '@gitroom/react/helpers/delete.dialog';
import { useT } from '@gitroom/react/translation/get.transation.service.client';
import { useModals } from '@gitroom/frontend/components/layout/new-modal';
import { useIntegrationList } from '@gitroom/frontend/components/launches/helpers/use.integration.list';
import {
  VideoStyleItem,
  videoStyleCosts,
  videoStyleGroups,
  videoStylesList,
} from '@gitroom/frontend/components/video-styles/video.styles.list';

interface VideoStylesResponse {
  custom: {
    id: string;
    name: string;
    origin?: string;
    description?: string;
    group: string;
    cost: string;
  }[];
  usage: { integrationId: string; style: string }[];
}

export const useVideoStyles = () => {
  const fetch = useFetch();

  const load = useCallback(async () => {
    return (await fetch('/video-styles')).json() as Promise<VideoStylesResponse>;
  }, []);

  return useSWR('video-styles', load, {
    revalidateOnFocus: false,
    revalidateOnReconnect: false,
    revalidateOnMount: true,
    fallbackData: { custom: [], usage: [] },
  });
};

// groups a new style can be filed under (the two status tabs are not folders)
const pickableGroups = Object.entries(videoStyleGroups).filter(
  ([key]) => !['rec', 'tried'].includes(key)
);

const StylePreview: FC<{ style?: VideoStyleItem; small?: boolean }> = ({
  style,
  small,
}) => {
  const size = small ? 'w-[86px] shrink-0 rounded-[8px]' : 'w-full';

  if (style?.cell) {
    return (
      <div
        role="img"
        aria-label={style.name}
        className={clsx(size, 'aspect-[360/203] bg-newColColor bg-no-repeat')}
        style={{
          backgroundImage: `url(/icons/video-styles/s${style.cell[0]}.jpg)`,
          backgroundSize: '500% 800%',
          backgroundPosition: `${style.cell[1] * 25}% ${
            (style.cell[2] * 100) / 7
          }%`,
        }}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className={clsx(
        size,
        'aspect-[360/203] bg-newColColor flex items-center justify-center text-center text-textItemBlur font-[600]',
        small ? 'text-[10px] p-[4px]' : 'text-[14px] p-[12px]'
      )}
    >
      {style ? style.placeholder || style.name : ''}
    </div>
  );
};

const Pill: FC<{ tone?: 'on' | 'free' | 'paid'; children: React.ReactNode }> = ({
  tone,
  children,
}) => (
  <span
    className={clsx(
      'inline-flex items-center min-h-[22px] py-[2px] px-[8px] rounded-[6px] text-[11px] leading-[1.3] font-[600] border',
      tone === 'on' && 'bg-btnPrimary text-white border-btnPrimary',
      tone === 'free' && 'border-[#32D583] text-[#32D583]',
      tone === 'paid' && 'border-[#F97066] text-[#F97066]',
      !tone && 'border-newTableBorder text-textItemBlur'
    )}
  >
    {children}
  </span>
);

const AddEditVideoStyle: FC<{
  data?: VideoStyleItem;
  reload: () => void;
}> = ({ data, reload }) => {
  const fetch = useFetch();
  const modal = useModals();
  const toaster = useToaster();
  const t = useT();
  const [name, setName] = useState(data?.name || '');
  const [origin, setOrigin] = useState(data?.origin || '');
  const [description, setDescription] = useState(data?.description || '');
  const [group, setGroup] = useState(data?.groups?.[0] || pickableGroups[0][0]);
  const [cost, setCost] = useState(data?.cost || 'unknown');
  const [saving, setSaving] = useState(false);

  const submit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (!name.trim()) {
        return;
      }
      setSaving(true);
      const response = await fetch('/video-styles', {
        method: 'POST',
        body: JSON.stringify({
          ...(data?.id ? { id: data.id } : {}),
          name: name.trim(),
          origin: origin.trim(),
          description: description.trim(),
          group,
          cost,
        }),
      });
      setSaving(false);
      if (!response.ok) {
        toaster.show(
          t('video_style_save_failed', 'Chưa lưu được phong cách'),
          'warning'
        );
        return;
      }
      reload();
      modal.closeAll();
      toaster.show(t('video_style_saved', 'Đã lưu phong cách'), 'success');
    },
    [name, origin, description, group, cost, data]
  );

  return (
    <form onSubmit={submit} className="flex flex-col gap-[16px]">
      <Input
        label="Tên phong cách"
        translationKey="video_style_name"
        name="name"
        value={name}
        disableForm={true}
        maxLength={120}
        onChange={(e) => setName(e.target.value)}
        autoFocus
      />
      <Input
        label="Nguồn (kênh mẫu, công cụ, người làm)"
        translationKey="video_style_origin"
        name="origin"
        value={origin}
        disableForm={true}
        maxLength={200}
        onChange={(e) => setOrigin(e.target.value)}
      />
      <Textarea
        label="Mô tả: hình trông thế nào, hợp đề tài gì"
        translationKey="video_style_description"
        name="description"
        value={description}
        disableForm={true}
        maxLength={2000}
        onChange={(e) => setDescription(e.target.value)}
      />
      <Select
        label="Nhóm"
        translationKey="video_style_group"
        name="group"
        value={group}
        disableForm={true}
        onChange={(e) => setGroup(e.target.value)}
      >
        {pickableGroups.map(([key, label]) => (
          <option key={key} value={key}>
            {label}
          </option>
        ))}
      </Select>
      <Select
        label="Chi phí"
        translationKey="video_style_cost"
        name="cost"
        value={cost}
        disableForm={true}
        onChange={(e) => setCost(e.target.value)}
      >
        {['free', 'paid', 'unknown'].map((key) => (
          <option key={key} value={key}>
            {videoStyleCosts[key]}
          </option>
        ))}
      </Select>
      <div className="flex gap-[8px] justify-end">
        <Button type="button" secondary onClick={() => modal.closeAll()}>
          {t('cancel', 'Cancel')}
        </Button>
        <Button type="submit" disabled={!name.trim()} loading={saving}>
          {t('save', 'Save')}
        </Button>
      </div>
    </form>
  );
};

export const VideoStylesComponent: FC = () => {
  const fetch = useFetch();
  const modal = useModals();
  const toaster = useToaster();
  const t = useT();
  const { data: integrations } = useIntegrationList();
  const { data, mutate } = useVideoStyles();

  const [group, setGroup] = useState('all');
  const [query, setQuery] = useState('');
  const [freeOnly, setFreeOnly] = useState(false);
  const [together, setTogether] = useState(true);
  const [channel, setChannel] = useState('');
  const [saving, setSaving] = useState('');

  const channels = useMemo(
    () => (integrations || []).filter((p: any) => !p.disabled),
    [integrations]
  );

  const styles = useMemo<VideoStyleItem[]>(
    () => [
      ...(data?.custom || []).map((p) => ({
        id: p.id,
        name: p.name,
        origin: p.origin || '',
        description: p.description || '',
        groups: [p.group],
        cost: p.cost,
        custom: true,
      })),
      ...videoStylesList,
    ],
    [data]
  );

  const usage = useMemo(
    () =>
      (data?.usage || []).reduce(
        (all, current) => ({ ...all, [current.integrationId]: current.style }),
        {} as Record<string, string>
      ),
    [data]
  );

  const targets = useMemo<string[]>(() => {
    if (together) {
      return channels.map((p: any) => p.id);
    }
    const picked = channels.find((p: any) => p.id === channel) || channels[0];
    return picked ? [picked.id] : [];
  }, [together, channels, channel]);

  const usedBy = useCallback(
    (id: string) => channels.filter((p: any) => usage[p.id] === id),
    [channels, usage]
  );

  const tabs = useMemo(
    () =>
      [
        ['all', t('video_styles_all', 'Tất cả')],
        ['using', t('video_styles_using', 'Đang dùng')],
        ['custom', t('video_styles_custom', 'Tự thêm')],
        ...Object.entries(videoStyleGroups),
      ].map(([key, label]) => ({
        key,
        label,
        total:
          key === 'all'
            ? styles.length
            : key === 'using'
            ? styles.filter((p) => usedBy(p.id).length).length
            : key === 'custom'
            ? styles.filter((p) => p.custom).length
            : styles.filter((p) => p.groups.includes(key)).length,
      })),
    [styles, usedBy]
  );

  const rows = useMemo(() => {
    const search = query.trim().toLowerCase();
    return styles.filter(
      (p) =>
        (group === 'all' ||
          (group === 'using'
            ? usedBy(p.id).length > 0
            : group === 'custom'
            ? p.custom
            : p.groups.includes(group))) &&
        (!freeOnly || p.cost === 'free') &&
        (!search ||
          `${p.name} ${p.origin} ${p.description} ${p.id}`
            .toLowerCase()
            .includes(search))
    );
  }, [styles, group, query, freeOnly, usedBy]);

  const useStyle = useCallback(
    (style: VideoStyleItem, remove: boolean) => async () => {
      if (!targets.length) {
        toaster.show(
          t(
            'video_styles_no_channel',
            'Chưa có kênh nào được nối. Nối kênh ở trang Lịch trước.'
          ),
          'warning'
        );
        return;
      }
      setSaving(style.id);
      const response = await fetch('/video-styles/usage', {
        method: 'PUT',
        body: JSON.stringify({
          integrations: targets,
          ...(remove ? {} : { style: style.id }),
        }),
      });
      await mutate();
      setSaving('');
      if (!response.ok) {
        toaster.show(
          t('video_style_save_failed', 'Chưa lưu được phong cách'),
          'warning'
        );
        return;
      }
      toaster.show(
        remove
          ? t('video_style_removed', 'Đã bỏ chọn phong cách')
          : t('video_style_picked', 'Đã chọn phong cách cho kênh'),
        'success'
      );
    },
    [targets, mutate]
  );

  const addEditStyle = useCallback(
    (style?: VideoStyleItem) => () => {
      modal.openModal({
        title: style
          ? t('video_style_edit', 'Sửa phong cách')
          : t('video_style_add', 'Thêm phong cách'),
        withCloseButton: true,
        children: <AddEditVideoStyle data={style} reload={mutate} />,
      });
    },
    [mutate]
  );

  const deleteStyle = useCallback(
    (style: VideoStyleItem) => async () => {
      if (
        await deleteDialog(
          t(
            'video_style_delete_confirm',
            `Xoá phong cách "${style.name}"? Kênh đang dùng kiểu này sẽ về "Chưa chọn kiểu".`
          )
        )
      ) {
        await fetch(`/video-styles/${style.id}`, {
          method: 'DELETE',
        });
        mutate();
        toaster.show(t('video_style_deleted', 'Đã xoá phong cách'), 'success');
      }
    },
    [mutate]
  );

  return (
    <div className="bg-newBgColorInner p-[20px] mobile:p-[12px] flex flex-1 min-w-0 flex-col gap-[16px] transition-all">
      <div className="flex items-center gap-[12px] mobile:flex-col mobile:items-start">
        <div className="flex-1 text-textItemBlur text-[14px]">
          {t(
            'video_styles_description',
            'Chọn kiểu dựng cho từng kênh. Mỗi kênh dùng một kiểu, đổi lúc nào cũng được.'
          )}
        </div>
        <Button onClick={addEditStyle()}>
          {t('video_style_add', 'Thêm phong cách')}
        </Button>
      </div>

      <div className="flex flex-col gap-[10px]">
        <label className="flex items-center gap-[8px] text-[14px] cursor-pointer w-fit">
          <input
            type="checkbox"
            className="w-[16px] h-[16px]"
            checked={together}
            onChange={(e) => setTogether(e.target.checked)}
          />
          {t('video_styles_together', 'Chọn một kiểu chung cho mọi kênh')}
        </label>
        {!channels.length && (
          <div className="border border-newTableBorder bg-newTableHeader rounded-[12px] p-[16px] text-[14px] text-textItemBlur">
            {t(
              'video_styles_no_channel',
              'Chưa có kênh nào được nối. Nối kênh ở trang Lịch trước.'
            )}
          </div>
        )}
        <div className="grid grid-cols-3 tablet:grid-cols-2 mobile:grid-cols-1 gap-[12px]">
          {channels.map((p: any) => {
            const style = styles.find((s) => s.id === usage[p.id]);
            const picked = targets.includes(p.id);
            return (
              <button
                key={p.id}
                type="button"
                aria-pressed={picked}
                onClick={() => {
                  setTogether(false);
                  setChannel(p.id);
                }}
                className={clsx(
                  'flex items-center gap-[12px] text-start min-h-[76px] p-[12px] rounded-[12px] bg-newTableHeader border-2 transition-colors',
                  picked ? 'border-btnPrimary' : 'border-newTableBorder'
                )}
              >
                <StylePreview style={style} small={true} />
                <div className="flex flex-col gap-[2px] min-w-0 flex-1">
                  <div className="flex items-center gap-[6px] text-[12px] text-textItemBlur">
                    <img
                      src={`/icons/platforms/${p.identifier}.png`}
                      alt=""
                      className="w-[14px] h-[14px] rounded-[3px]"
                    />
                    <span className="truncate">{p.name}</span>
                  </div>
                  <div className="text-[15px] font-[600] truncate">
                    {style
                      ? style.name
                      : t('video_styles_not_picked', 'Chưa chọn kiểu')}
                  </div>
                  <div className="text-[12px] text-btnPrimary font-[600]">
                    {picked
                      ? t('video_styles_picking', 'Đang chọn cho kênh này')
                      : t('video_styles_click_to_pick', 'Bấm để chọn')}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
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
            aria-selected={group === p.key}
            onClick={() => setGroup(p.key)}
            className={clsx(
              'h-[40px] px-[12px] rounded-[8px] whitespace-nowrap text-[14px] font-[600] flex items-center gap-[6px] transition-colors hover:bg-boxFocused',
              group === p.key
                ? 'bg-boxFocused text-textItemFocused'
                : 'text-textItemBlur'
            )}
          >
            {p.label}
            <span className="text-[12px] opacity-70">{p.total}</span>
          </button>
        ))}
      </div>

      <div className="flex items-center gap-[12px] flex-wrap">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label={t('video_styles_search', 'Tìm phong cách')}
          placeholder={t('video_styles_search', 'Tìm phong cách')}
          className="h-[42px] w-[320px] mobile:w-full bg-newBgColorInner px-[16px] outline-none border-newTableBorder border rounded-[8px] text-[14px]"
        />
        <label className="flex items-center gap-[8px] text-[14px] cursor-pointer">
          <input
            type="checkbox"
            className="w-[16px] h-[16px]"
            checked={freeOnly}
            onChange={(e) => setFreeOnly(e.target.checked)}
          />
          {t('video_styles_free_only', 'Chỉ kiểu không cần AI trả phí')}
        </label>
        <div className="ms-auto text-[13px] text-textItemBlur">
          {rows.length} / {styles.length}
        </div>
      </div>

      {!rows.length && (
        <div className="text-center text-textItemBlur py-[40px]">
          {t('video_styles_empty', 'Không có phong cách nào khớp.')}
        </div>
      )}

      <div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-[16px]">
        {rows.map((style) => {
          const channelsUsing = usedBy(style.id);
          const usedHere =
            targets.length > 0 && targets.every((id) => usage[id] === style.id);
          const groupKey =
            style.groups.find((p) => !['rec', 'tried', 'ev'].includes(p)) ||
            style.groups[0];
          return (
            <article
              key={style.id}
              className={clsx(
                'flex flex-col min-w-0 overflow-hidden rounded-[12px] bg-newTableHeader border',
                channelsUsing.length
                  ? 'border-btnPrimary ring-2 ring-btnPrimary'
                  : 'border-newTableBorder'
              )}
            >
              <StylePreview style={style} />
              <div className="flex flex-col gap-[8px] p-[12px] flex-1">
                <div className="flex flex-wrap gap-[6px] empty:hidden">
                  {!!channelsUsing.length && (
                    <Pill tone="on">
                      {t('video_styles_using', 'Đang dùng')}:{' '}
                      {channelsUsing.map((p: any) => p.name).join(', ')}
                    </Pill>
                  )}
                  {style.groups.includes('rec') && (
                    <Pill>{videoStyleGroups.rec}</Pill>
                  )}
                  {!!style.tried && (
                    <Pill tone="free">{videoStyleGroups.tried}</Pill>
                  )}
                  {style.custom && (
                    <Pill>{t('video_styles_custom', 'Tự thêm')}</Pill>
                  )}
                </div>
                <h3 className="text-[15px] font-[600] leading-[1.3]">
                  {style.name}
                </h3>
                {!!style.origin && (
                  <div className="text-[12px] text-textItemBlur">
                    {style.origin}
                  </div>
                )}
                {!!style.description && (
                  <p className="text-[13px] leading-[1.5]">
                    {style.description}
                  </p>
                )}
                {!!style.tried && (
                  <p className="text-[13px] leading-[1.5] text-[#32D583]">
                    {style.tried}
                  </p>
                )}
                <div className="flex flex-wrap gap-[6px]">
                  {!!videoStyleGroups[groupKey] && (
                    <Pill>{videoStyleGroups[groupKey]}</Pill>
                  )}
                  {style.cost !== 'none' && (
                    <Pill
                      tone={
                        style.cost === 'free'
                          ? 'free'
                          : style.cost === 'paid'
                          ? 'paid'
                          : undefined
                      }
                    >
                      {style.costLabel || videoStyleCosts[style.cost]}
                    </Pill>
                  )}
                </div>
                <div className="flex gap-[8px] mt-auto pt-[4px]">
                  <Button
                    className="flex-1 !h-[44px] rounded-[8px]"
                    secondary={usedHere}
                    loading={saving === style.id}
                    onClick={useStyle(style, usedHere)}
                  >
                    {usedHere
                      ? t('video_styles_remove', 'Đang dùng · bấm để bỏ')
                      : together
                      ? t('video_styles_use_all', 'Dùng cho mọi kênh')
                      : t('video_styles_use_one', 'Dùng cho kênh đang chọn')}
                  </Button>
                </div>
                {style.custom && (
                  <div className="flex gap-[8px]">
                    <Button
                      className="flex-1 rounded-[8px]"
                      secondary
                      onClick={addEditStyle(style)}
                    >
                      {t('edit', 'Edit')}
                    </Button>
                    <Button
                      className="flex-1 rounded-[8px]"
                      secondary
                      onClick={deleteStyle(style)}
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
