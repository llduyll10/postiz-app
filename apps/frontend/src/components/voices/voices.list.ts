export interface VoiceSample {
  label: string;
  // file under /public, or a full link when the audio must stay out of this repository
  src?: string;
  link?: string;
}

export interface VoiceItem {
  id: string;
  name: string;
  kind: 'owner' | 'preset';
  origin: string;
  description: string;
  usedFor: string;
  howToUse: string;
  notes?: string;
  samples: VoiceSample[];
}

export const voiceKinds: Record<VoiceItem['kind'], string> = {
  owner: 'Giọng của anh',
  preset: 'Giọng dựng sẵn',
};

// add a new voice here; recordings of real people never go into this repository
export const voicesList: VoiceItem[] = [
  {
    id: 'owner',
    name: 'Giọng của anh',
    kind: 'owner',
    origin: 'Máy đọc tại máy Mac, theo giọng mẫu anh thu',
    description:
      'Giọng đang dùng cho kênh Dev Khám Phá. Nghe gần, thật, hợp kể chuyện kiểu “bạn là…”.',
    usedFor: 'Dev Khám Phá (các tập từ 3 đến 6 đã đăng)',
    howToUse: 'Trong thư mục tập: python3 voice_owner.py',
    notes:
      'File giọng mẫu chỉ nằm trên máy của anh, không đưa lên mạng. Nghe giọng này trong tập đã đăng.',
    samples: [
      {
        label: 'Nghe trong tập 6 đã đăng',
        link: 'https://www.youtube.com/shorts/J-tOdp8Emfg',
      },
    ],
  },
  {
    id: 'thien-minh',
    name: 'Thiện Minh',
    kind: 'preset',
    origin: 'Giọng nam miền Bắc, kiểu kể chuyện, có sẵn của bộ đọc VieNeu, chạy tại máy',
    description:
      'Giọng anh chọn ngày 27/12 vì gần với giọng kênh mẫu. Dùng cho video kiểu nhân vật 2D kể chuyện.',
    usedFor: 'Chưa dùng cho kênh nào',
    howToUse:
      'Trong thư mục tập: voice.py với voice = “Thiện Minh” (mẫu ở three-voxel/voice.py)',
    notes: 'Đăng video dùng giọng này phải ghi “Giọng đọc AI”.',
    samples: [{ label: 'Đọc thử', src: '/icons/voices/thien-minh.mp3' }],
  },
  {
    id: 'thanh-binh',
    name: 'Thanh Bình',
    kind: 'preset',
    origin: 'Giọng nam có sẵn của bộ đọc VieNeu, chạy tại máy',
    description:
      'Giọng nam rõ chữ, đọc đều. Muốn nhấn nhá thì viết lời có dấu “…”, “?!”, chia câu ngắn và chèn quãng nghỉ trước câu chốt.',
    usedFor: 'Chưa dùng cho kênh nào',
    howToUse:
      'Trong thư mục tập: voice.py với voice = “Thanh Bình” (mẫu ở three-voxel/voice.py)',
    notes: 'Đăng video dùng giọng này phải ghi “Giọng đọc AI”.',
    samples: [
      { label: 'Đọc đều', src: '/icons/voices/thanh-binh-even.mp3' },
      { label: 'Nhấn nhá', src: '/icons/voices/thanh-binh-expressive.mp3' },
    ],
  },
];
