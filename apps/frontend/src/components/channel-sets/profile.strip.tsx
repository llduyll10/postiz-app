'use client';

import React, { FC, useCallback, useEffect, useRef } from 'react';
import { useModals } from '@gitroom/frontend/components/layout/new-modal';
import { useT } from '@gitroom/react/translation/get.transation.service.client';
import {
  ChannelSet,
  useChannelSets,
  useProfileSet,
} from '@gitroom/frontend/components/channel-sets/use.channel.sets';

export const ChannelSetAvatar: FC<{
  set: ChannelSet;
  picture?: string;
  size?: number;
}> = ({ set, picture, size = 44 }) => {
  const style = { width: size, height: size, backgroundColor: set.color };
  if (picture) {
    return (
      <img
        src={picture}
        alt=""
        style={style}
        className="rounded-full object-cover shrink-0"
      />
    );
  }
  return (
    <span
      aria-hidden="true"
      style={style}
      className="rounded-full shrink-0 flex items-center justify-center text-white font-[700]"
    >
      {set.name.slice(0, 1).toUpperCase()}
    </span>
  );
};

const PickProfileSet: FC<{
  sets: ChannelSet[];
  pick: (id: string) => void;
}> = ({ sets, pick }) => {
  const t = useT();
  return (
    <div className="flex flex-col gap-[8px] min-w-[300px] mobile:min-w-0">
      {sets.map((set) => (
        <button
          key={set.id}
          type="button"
          onClick={() => pick(set.id)}
          className="flex items-center gap-[12px] min-h-[56px] px-[12px] rounded-[10px] bg-btnSimple hover:bg-boxFocused transition-colors text-start font-[600]"
        >
          <ChannelSetAvatar set={set} size={36} />
          <span>{set.name}</span>
        </button>
      ))}
      <button
        type="button"
        onClick={() => pick('none')}
        className="min-h-[44px] px-[12px] rounded-[10px] text-textItemBlur hover:bg-boxFocused transition-colors text-start text-[14px]"
      >
        {t('channel_set_profile_none', 'Không thuộc bộ nào')}
      </button>
    </div>
  );
};

export const useAskProfileSet = () => {
  const modal = useModals();
  const t = useT();
  const { setProfileSet } = useProfileSet();

  return useCallback(
    (sets: ChannelSet[]) => {
      modal.openModal({
        title: t(
          'channel_set_profile_question',
          'Hồ sơ Chrome này của bộ kênh nào?'
        ),
        withCloseButton: true,
        children: (
          <PickProfileSet
            sets={sets}
            pick={(id) => {
              setProfileSet(id);
              modal.closeAll();
            }}
          />
        ),
      });
    },
    [setProfileSet]
  );
};

// one line above every page: which set this browser profile is for
export const ProfileStrip: FC = () => {
  const t = useT();
  const { data: sets } = useChannelSets();
  const { ready, profileSet } = useProfileSet();
  const ask = useAskProfileSet();
  const asked = useRef(false);

  // first visit in this browser profile: ask once
  useEffect(() => {
    if (!ready || profileSet || asked.current || !sets?.length) {
      return;
    }
    asked.current = true;
    ask(sets);
  }, [ready, profileSet, sets]);

  if (!ready || !sets?.length) {
    return null;
  }

  const current = sets.find((set) => set.id === profileSet);
  const color = current?.color || '#8a8a8a';

  return (
    <div
      role="status"
      data-profile-set={current?.id || ''}
      className="flex items-center gap-[10px] min-h-[44px] ps-[20px] pe-[8px] mobile:ps-[12px] text-[14px]"
      style={{
        backgroundColor: `color-mix(in srgb, ${color} 18%, var(--new-bgColorInner))`,
      }}
    >
      <span
        aria-hidden="true"
        className="w-[10px] h-[10px] rounded-full shrink-0"
        style={{ backgroundColor: color }}
      />
      <span className="flex-1 min-w-0 truncate">
        {current ? (
          <>
            {t('channel_set_profile_is', 'Hồ sơ này:')}{' '}
            <b className="font-[700]">{current.name}</b>
          </>
        ) : (
          t('channel_set_profile_unset', 'Hồ sơ này chưa gắn bộ kênh')
        )}
      </span>
      <button
        type="button"
        onClick={() => ask(sets)}
        className="min-h-[36px] px-[12px] rounded-[8px] font-[600] hover:bg-boxFocused transition-colors"
      >
        {current
          ? t('channel_set_profile_change', 'Đổi')
          : t('channel_set_profile_set', 'Gắn')}
      </button>
    </div>
  );
};

// in the composer: warn when the picked channels belong to another set
export const ChannelSetGuard: FC<{ integrations: string[] }> = ({
  integrations,
}) => {
  const t = useT();
  const { data: sets } = useChannelSets();
  const { profileSet } = useProfileSet();

  if (!sets?.length || !profileSet || !integrations.length) {
    return null;
  }

  const current = sets.find((set) => set.id === profileSet);
  const other = sets.find(
    (set) =>
      set.id !== profileSet &&
      set.links.some(
        (link) => link.integrationId && integrations.includes(link.integrationId)
      )
  );

  if (!other) {
    return null;
  }

  return (
    <div
      role="alert"
      className="rounded-[8px] border border-red-500/60 bg-red-500/10 px-[12px] py-[10px] text-[14px]"
    >
      <b className="font-[700]">
        {t('channel_set_guard_title', 'Bài này của')} {other.name}
        {current
          ? `, ${t('channel_set_guard_here', 'anh đang ở hồ sơ')} ${
              current.name
            }.`
          : '.'}
      </b>{' '}
      {t(
        'channel_set_guard_text',
        'Lên lịch cho máy tự đăng vẫn được. Phần đăng tay thì mở đúng hồ sơ Chrome của bộ đó.'
      )}
    </div>
  );
};
