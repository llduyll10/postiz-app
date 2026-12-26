'use client';

import React, { FC, useCallback, useMemo, useState } from 'react';
import { useFetch } from '@gitroom/helpers/utils/custom.fetch';
import { Button } from '@gitroom/react/form/button';
import { Input } from '@gitroom/react/form/input';
import { useToaster } from '@gitroom/react/toaster/toaster';
import { deleteDialog } from '@gitroom/react/helpers/delete.dialog';
import { useT } from '@gitroom/react/translation/get.transation.service.client';
import { useModals } from '@gitroom/frontend/components/layout/new-modal';
import { useIntegrationList } from '@gitroom/frontend/components/launches/helpers/use.integration.list';
import {
  ChannelSet,
  ChannelSetLink,
  channelSetPlatformNames,
  channelSetPlatforms,
  useChannelSets,
  useProfileSet,
} from '@gitroom/frontend/components/channel-sets/use.channel.sets';
import { ChannelSetAvatar } from '@gitroom/frontend/components/channel-sets/profile.strip';

const field =
  'h-[44px] shrink-0 w-full min-w-0 bg-newBgColorInner px-[12px] outline-none border border-newTableBorder rounded-[8px] text-[14px] focus:border-btnPrimary';

const colors = ['#ff7a1a', '#3b82f6', '#00a888', '#e5484d', '#a855f7', '#eab308'];

const AddEditChannelSet: FC<{
  data?: ChannelSet;
  integrations: any[];
  reload: () => void;
}> = ({ data, integrations, reload }) => {
  const fetch = useFetch();
  const modal = useModals();
  const toaster = useToaster();
  const t = useT();
  const [name, setName] = useState(data?.name || '');
  const [color, setColor] = useState(data?.color || colors[0]);
  const [googleAccount, setGoogleAccount] = useState(data?.googleAccount || '');
  const [links, setLinks] = useState<ChannelSetLink[]>(
    channelSetPlatforms.map(
      (platform) =>
        data?.links?.find((link) => link.platform === platform) || { platform }
    )
  );
  const [saving, setSaving] = useState(false);

  const change = useCallback(
    (platform: string, values: Partial<ChannelSetLink>) => {
      setLinks((all) =>
        all.map((link) =>
          link.platform === platform ? { ...link, ...values } : link
        )
      );
    },
    []
  );

  const submit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (!name.trim()) {
        return;
      }
      setSaving(true);
      const response = await fetch('/channel-sets', {
        method: 'POST',
        body: JSON.stringify({
          ...(data?.id ? { id: data.id } : {}),
          name: name.trim(),
          color,
          googleAccount: googleAccount.trim(),
          links: links
            .map((link) => ({
              platform: link.platform,
              name: (link.name || '').trim(),
              url: (link.url || '').trim(),
              ...(link.integrationId
                ? { integrationId: link.integrationId }
                : {}),
            }))
            .filter((link) => link.name || link.url || link.integrationId),
        }),
      });
      setSaving(false);
      if (!response.ok) {
        toaster.show(
          t(
            'channel_set_save_failed',
            'Chưa lưu được. Link phải bắt đầu bằng https://'
          ),
          'warning'
        );
        return;
      }
      reload();
      modal.closeAll();
      toaster.show(t('channel_set_saved', 'Đã lưu bộ kênh'), 'success');
    },
    [name, color, googleAccount, links, data]
  );

  return (
    <form
      onSubmit={submit}
      className="flex flex-col gap-[16px] w-[520px] max-w-full"
    >
      <Input
        label="Tên bộ kênh"
        translationKey="channel_set_name"
        name="name"
        value={name}
        disableForm={true}
        maxLength={80}
        onChange={(e) => setName(e.target.value)}
        autoFocus
      />
      <Input
        label="Tài khoản Google giữ bộ (chỉ ghi tên, không ghi mật khẩu)"
        translationKey="channel_set_google"
        name="googleAccount"
        value={googleAccount}
        disableForm={true}
        maxLength={120}
        onChange={(e) => setGoogleAccount(e.target.value)}
      />
      <div className="flex flex-col gap-[6px]">
        <div className="text-[14px]">{t('channel_set_color', 'Màu')}</div>
        <div className="flex gap-[4px]">
          {colors.map((p) => (
            <button
              key={p}
              type="button"
              aria-label={p}
              aria-pressed={color === p}
              onClick={() => setColor(p)}
              className="w-[44px] h-[44px] flex items-center justify-center rounded-[8px] hover:bg-boxFocused"
            >
              <span
                className="w-[26px] h-[26px] rounded-full"
                style={{
                  backgroundColor: p,
                  boxShadow:
                    color === p
                      ? '0 0 0 2px var(--new-bgColorInner), 0 0 0 4px currentColor'
                      : 'none',
                }}
              />
            </button>
          ))}
        </div>
      </div>
      {links.map((link) => {
        const provider = link.platform;
        const connected = integrations.filter(
          (p: any) => p.identifier?.indexOf(provider) === 0
        );
        return (
          <fieldset
            key={provider}
            className="flex flex-col gap-[8px] border-t border-newTableBorder pt-[8px]"
          >
            <legend className="font-[600] text-[14px] pe-[8px]">
              {channelSetPlatformNames[provider]}
            </legend>
            <div className="grid grid-cols-2 mobile:grid-cols-1 gap-[8px]">
              <input
                className={field}
                aria-label={`${channelSetPlatformNames[provider]}: ${t(
                  'channel_set_link_name',
                  'Tên kênh'
                )}`}
                placeholder={t('channel_set_link_name', 'Tên kênh')}
                value={link.name || ''}
                maxLength={120}
                onChange={(e) => change(provider, { name: e.target.value })}
              />
              <input
                className={field}
                aria-label={`${channelSetPlatformNames[provider]}: ${t(
                  'channel_set_link_url',
                  'Link mở'
                )}`}
                placeholder="https://…"
                value={link.url || ''}
                maxLength={500}
                onChange={(e) => change(provider, { url: e.target.value })}
              />
            </div>
            <select
              className={field}
              aria-label={`${channelSetPlatformNames[provider]}: ${t(
                'channel_set_link_integration',
                'Kênh đã nối'
              )}`}
              value={link.integrationId || ''}
              onChange={(e) =>
                change(provider, { integrationId: e.target.value })
              }
            >
              <option value="">
                {t('channel_set_link_manual', 'Chưa nối, đăng tay')}
              </option>
              {connected.map((p: any) => (
                <option key={p.id} value={p.id}>
                  {t('channel_set_link_machine', 'Máy tự đăng qua')}: {p.name}
                </option>
              ))}
            </select>
          </fieldset>
        );
      })}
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

export const ChannelSetsComponent: FC = () => {
  const fetch = useFetch();
  const modal = useModals();
  const toaster = useToaster();
  const t = useT();
  const { data: integrations } = useIntegrationList();
  const { data: sets, mutate } = useChannelSets();
  const { profileSet } = useProfileSet();

  const channels = useMemo(
    () => (integrations || []).filter((p: any) => !p.disabled),
    [integrations]
  );

  const edit = useCallback(
    (set?: ChannelSet) => () => {
      modal.openModal({
        title: set
          ? t('channel_set_edit', 'Sửa bộ kênh')
          : t('channel_set_add', 'Thêm bộ kênh'),
        withCloseButton: true,
        children: (
          <AddEditChannelSet
            data={set}
            integrations={channels}
            reload={mutate}
          />
        ),
      });
    },
    [mutate, channels]
  );

  const remove = useCallback(
    (set: ChannelSet) => async () => {
      if (
        !(await deleteDialog(
          `${t('channel_set_delete', 'Xoá bộ kênh')} ${set.name}?`
        ))
      ) {
        return;
      }
      await fetch(`/channel-sets/${set.id}`, { method: 'DELETE' });
      mutate();
      toaster.show(t('channel_set_deleted', 'Đã xoá bộ kênh'), 'success');
    },
    [mutate]
  );

  return (
    <div className="bg-newBgColorInner flex-1 p-[20px] mobile:p-[12px] flex flex-col gap-[16px]">
      <div className="flex items-center gap-[12px]">
        <p className="flex-1 text-[14px] text-textItemBlur">
          {t(
            'channel_sets_intro',
            'Mỗi bộ: một tài khoản Google, một hồ sơ Chrome, ba kênh.'
          )}
        </p>
        <Button type="button" onClick={edit()}>
          {t('channel_set_add', 'Thêm bộ kênh')}
        </Button>
      </div>
      <div className="grid grid-cols-2 mobile:grid-cols-1 gap-[16px] items-start max-w-[900px]">
        {(sets || []).map((set) => {
          const picture = set.links
            .map(
              (link) =>
                channels.find((p: any) => p.id === link.integrationId)?.picture
            )
            .find(Boolean);
          return (
            <section
              key={set.id}
              className="bg-newBgColor rounded-[12px] p-[16px] flex flex-col min-w-0"
              style={{ borderTop: `3px solid ${set.color}` }}
            >
              <div className="flex items-center gap-[12px] pb-[12px]">
                <ChannelSetAvatar set={set} picture={picture} />
                <div className="flex-1 min-w-0">
                  <h2 className="text-[18px] font-[700] leading-[1.2] truncate">
                    {set.name}
                  </h2>
                  <p className="text-[14px] text-textItemBlur truncate">
                    {set.googleAccount
                      ? `Google: ${set.googleAccount}`
                      : t('channel_set_no_google', 'Chưa khai tài khoản Google')}
                  </p>
                </div>
                {set.id === profileSet && (
                  <span className="text-[13px] font-[700] text-[#00a888] whitespace-nowrap">
                    {t('channel_set_open_here', 'Đang mở')}
                  </span>
                )}
              </div>
              {channelSetPlatforms.map((platform) => {
                const link = set.links.find((p) => p.platform === platform);
                return (
                  <div
                    key={platform}
                    className="flex items-center gap-[10px] min-h-[44px] border-t border-newTableBorder"
                  >
                    <img
                      src={`/icons/platforms/${platform}.png`}
                      alt={channelSetPlatformNames[platform]}
                      className="w-[18px] h-[18px] rounded-[4px] shrink-0"
                    />
                    <span className="flex-1 min-w-0 truncate">
                      {link?.name || (
                        <span className="text-textItemBlur">
                          {t('channel_set_link_empty', 'Chưa có')}
                        </span>
                      )}
                      {!!link?.name && !link.integrationId && (
                        <small className="text-textItemBlur text-[13px] ms-[6px]">
                          {t('channel_set_link_by_hand', 'đăng tay')}
                        </small>
                      )}
                    </span>
                    {link?.url ? (
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[36px] px-[14px] flex items-center rounded-[8px] font-[600] text-[14px] bg-btnSimple text-newTextColor hover:bg-boxFocused transition-colors"
                      >
                        {t('channel_set_link_open', 'Mở')}
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={edit(set)}
                        className="min-h-[36px] px-[14px] flex items-center rounded-[8px] font-[600] text-[14px] bg-btnSimple text-newTextColor hover:bg-boxFocused transition-colors"
                      >
                        {t('channel_set_link_add', 'Thêm')}
                      </button>
                    )}
                  </div>
                );
              })}
              <details className="border-t border-newTableBorder">
                <summary className="min-h-[44px] flex items-center cursor-pointer text-[14px] font-[600] text-textItemBlur">
                  {t('channel_set_new_computer', 'Cài máy mới')}
                </summary>
                <ol className="list-decimal ps-[20px] pb-[8px] text-[14px] text-textItemBlur flex flex-col gap-[6px]">
                  <li>
                    Chrome: thêm hồ sơ tên{' '}
                    <b className="text-newTextColor">{set.name}</b>.
                  </li>
                  <li>
                    Đăng nhập Google{' '}
                    <b className="text-newTextColor">
                      {set.googleAccount || 'của bộ'}
                    </b>
                    , bật đồng bộ.
                  </li>
                  <li>Đăng nhập Facebook, TikTok của bộ.</li>
                  <li>
                    Mở trang này, chọn{' '}
                    <b className="text-newTextColor">{set.name}</b>.
                  </li>
                </ol>
              </details>
              <div className="flex gap-[4px] border-t border-newTableBorder pt-[8px]">
                <button
                  type="button"
                  onClick={edit(set)}
                  className="min-h-[44px] px-[10px] rounded-[8px] text-[14px] font-[600] hover:bg-boxFocused transition-colors"
                >
                  {t('channel_set_edit_short', 'Sửa')}
                </button>
                <button
                  type="button"
                  onClick={remove(set)}
                  className="min-h-[44px] px-[10px] rounded-[8px] text-[14px] font-[600] text-textItemBlur hover:bg-boxFocused transition-colors"
                >
                  {t('channel_set_delete_short', 'Xoá')}
                </button>
              </div>
            </section>
          );
        })}
      </div>
      {sets && !sets.length && (
        <p className="text-textItemBlur">
          {t('channel_sets_empty', 'Chưa có bộ kênh nào.')}
        </p>
      )}
    </div>
  );
};

// plain page an agent opens to learn which set this browser profile is for
export const WhoAmIComponent: FC = () => {
  const { data: sets } = useChannelSets();
  const { ready, profileSet } = useProfileSet();

  if (!ready || !sets) {
    return null;
  }

  const current = sets.find((set) => set.id === profileSet);

  return (
    <pre
      id="whoami"
      className="bg-newBgColorInner flex-1 p-[20px] text-[14px] whitespace-pre-wrap"
    >
      {JSON.stringify(
        {
          profile_set: current?.name || null,
          google_account: current?.googleAccount || null,
          channels: (current?.links || []).map((link) => ({
            platform: link.platform,
            name: link.name || null,
            posts_by: link.integrationId ? 'machine' : 'hand',
          })),
          all_sets: sets.map((set) => set.name),
        },
        null,
        2
      )}
    </pre>
  );
};
