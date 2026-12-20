export const STORE_IMAGES = {
  hero: '/spark/app/app_17m7rexcwrg/runtime/api/v1/storage/object/bucket_aadlevcsbrggy_static/static%2Faadleutdylqjq_ve_miaoda',
  craftHands: '/spark/app/app_17m7rexcwrg/runtime/api/v1/storage/object/bucket_aadlevcsbrggy_static/static%2Faadleuunwqieo_ve_miaoda',
  strawMacro: '/spark/app/app_17m7rexcwrg/runtime/api/v1/storage/object/bucket_aadlevcsbrggy_static/static%2Faadleuxxwjaaq_ve_miaoda',
} as const;

export type RoomSceneId = 'living' | 'dining' | 'study';

export interface RoomScene {
  id: RoomSceneId;
  label: string;
  imageUrl: string;
  wallX: number;
  wallY: number;
  wallWidth: number;
  wallHeight: number;
}

export const ROOM_SCENES: RoomScene[] = [
  {
    id: 'living',
    label: 'Living room',
    imageUrl: '/spark/app/app_17m7rexcwrg/runtime/api/v1/storage/object/bucket_aadlevcsbrggy_static/static%2Faadleurpu5mco_ve_miaoda',
    wallX: 50,
    wallY: 34,
    wallWidth: 26,
    wallHeight: 44,
  },
  {
    id: 'dining',
    label: 'Dining room',
    imageUrl: '/spark/app/app_17m7rexcwrg/runtime/api/v1/storage/object/bucket_aadlevcsbrggy_static/static%2Faadleuolhgmdg_ve_miaoda',
    wallX: 50,
    wallY: 34,
    wallWidth: 25,
    wallHeight: 43,
  },
  {
    id: 'study',
    label: 'Study',
    imageUrl: '/spark/app/app_17m7rexcwrg/runtime/api/v1/storage/object/bucket_aadlevcsbrggy_static/static%2Faadleuou4pcfg_ve_miaoda',
    wallX: 50,
    wallY: 33,
    wallWidth: 23,
    wallHeight: 42,
  },
];

export type FrameId = 'oak' | 'ebony' | 'brass' | 'float';

export interface FrameOption {
  id: FrameId;
  label: string;
  className: string;
  paddingClassName: string;
}

export const FRAME_OPTIONS: FrameOption[] = [
  {
    id: 'oak',
    label: 'Natural oak',
    className: 'frame-oak',
    paddingClassName: 'p-[5px] sm:p-[9px]',
  },
  {
    id: 'ebony',
    label: 'Ebony',
    className: 'frame-ebony',
    paddingClassName: 'p-[5px] sm:p-[9px]',
  },
  {
    id: 'brass',
    label: 'Brushed brass',
    className: 'frame-brass',
    paddingClassName: 'p-[4px] sm:p-[7px]',
  },
  {
    id: 'float',
    label: 'Float mount',
    className: 'frame-float',
    paddingClassName: 'p-[3px] sm:p-[5px]',
  },
];
