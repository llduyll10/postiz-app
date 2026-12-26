'use client';

import { useCallback, useEffect, useState } from 'react';
import useSWR from 'swr';
import { useFetch } from '@gitroom/helpers/utils/custom.fetch';

export interface ChannelSetLink {
  platform: 'youtube' | 'facebook' | 'tiktok';
  name?: string;
  url?: string;
  integrationId?: string;
}

export interface ChannelSet {
  id: string;
  name: string;
  color: string;
  googleAccount?: string;
  links: ChannelSetLink[];
}

export const channelSetPlatforms = ['youtube', 'facebook', 'tiktok'] as const;

export const channelSetPlatformNames: Record<string, string> = {
  youtube: 'YouTube',
  facebook: 'Facebook',
  tiktok: 'TikTok',
};

export const useChannelSets = () => {
  const fetch = useFetch();

  const load = useCallback(async () => {
    const response = await fetch('/channel-sets');
    return (response.ok ? await response.json() : []) as ChannelSet[];
  }, []);

  return useSWR('channel-sets', load, {
    revalidateOnFocus: false,
    revalidateOnReconnect: false,
    revalidateOnMount: true,
  });
};

// which set this browser profile belongs to. localStorage is per browser
// profile, so every profile on every computer answers for itself once.
const KEY = 'bravix-social-profile-set';
const EVENT = 'bravix-social-profile-set';

const readProfileSet = () => {
  try {
    return window.localStorage.getItem(KEY) || '';
  } catch (err) {
    return '';
  }
};

export const useProfileSet = () => {
  const [ready, setReady] = useState(false);
  const [profileSet, setValue] = useState('');

  useEffect(() => {
    const sync = () => setValue(readProfileSet());
    sync();
    setReady(true);
    window.addEventListener(EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const setProfileSet = useCallback((id: string) => {
    try {
      window.localStorage.setItem(KEY, id);
      document.cookie = `${KEY}=${encodeURIComponent(
        id
      )}; path=/; max-age=31536000; samesite=lax`;
    } catch (err) {
      /* private window: the answer lasts until the tab closes */
    }
    window.dispatchEvent(new Event(EVENT));
  }, []);

  return { ready, profileSet, setProfileSet };
};
