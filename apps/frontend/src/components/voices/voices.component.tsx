'use client';

import React, { FC } from 'react';
import clsx from 'clsx';
import { useT } from '@gitroom/react/translation/get.transation.service.client';
import {
  voiceKinds,
  voicesList,
} from '@gitroom/frontend/components/voices/voices.list';

const Pill: FC<{ tone?: 'owner'; children: React.ReactNode }> = ({
  tone,
  children,
}) => (
  <span
    className={clsx(
      'px-[8px] py-[2px] rounded-[6px] text-[12px] font-[600] border',
      tone === 'owner'
        ? 'border-btnPrimary text-btnPrimary'
        : 'border-newTableBorder text-textItemBlur'
    )}
  >
    {children}
  </span>
);

const Row: FC<{ label: string; children: React.ReactNode }> = ({
  label,
  children,
}) => (
  <div className="flex flex-col gap-[2px]">
    <div className="text-[12px] text-textItemBlur">{label}</div>
    <div className="text-[13px] leading-[1.5] break-words">{children}</div>
  </div>
);

export const VoicesComponent: FC = () => {
  const t = useT();

  return (
    <div className="bg-newBgColorInner p-[20px] mobile:p-[12px] flex flex-1 min-w-0 flex-col gap-[16px] transition-all">
      <div className="text-textItemBlur text-[14px]">
        {t(
          'voices_description',
          'Các giọng đọc dùng cho video. Bấm nghe thử từng giọng trước khi chọn.'
        )}
      </div>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(320px,1fr))] gap-[16px]">
        {voicesList.map((voice) => (
          <article
            key={voice.id}
            className="flex flex-col gap-[12px] min-w-0 rounded-[12px] bg-newTableHeader border border-newTableBorder p-[16px]"
          >
            <div className="flex flex-wrap gap-[6px]">
              <Pill tone={voice.kind === 'owner' ? 'owner' : undefined}>
                {voiceKinds[voice.kind]}
              </Pill>
            </div>
            <div>
              <h3 className="text-[17px] font-[600] leading-[1.3]">
                {voice.name}
              </h3>
              <div className="text-[12px] text-textItemBlur">
                {voice.origin}
              </div>
            </div>
            <p className="text-[13px] leading-[1.5]">{voice.description}</p>

            <div className="flex flex-col gap-[10px]">
              {voice.samples.map((sample) => (
                <div key={sample.label} className="flex flex-col gap-[4px]">
                  <div className="text-[12px] font-[600]">{sample.label}</div>
                  {sample.src ? (
                    <audio
                      controls
                      preload="none"
                      src={sample.src}
                      className="w-full h-[44px]"
                    />
                  ) : (
                    <a
                      href={sample.link}
                      target="_blank"
                      rel="noreferrer"
                      className="h-[44px] flex items-center justify-center rounded-[8px] border border-newTableBorder text-[14px] font-[600] cursor-pointer hover:border-btnPrimary hover:text-btnPrimary transition-colors"
                    >
                      {t('voices_open', 'Mở để nghe')}
                    </a>
                  )}
                </div>
              ))}
            </div>

            <Row label={t('voices_used_for', 'Đang dùng cho')}>
              {voice.usedFor}
            </Row>
            <Row label={t('voices_how', 'Cách gọi')}>{voice.howToUse}</Row>
            {!!voice.notes && (
              <Row label={t('voices_notes', 'Lưu ý')}>{voice.notes}</Row>
            )}
          </article>
        ))}
      </div>
    </div>
  );
};
