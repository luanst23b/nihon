import type { JlptLevel } from '@/src/types';
import { VIDEO_N5_EPISODES } from "./videos/video-n5";
import { VIDEO_N5_EXTRA_EPISODES } from "./videos/video-n5-extra";
import { VIDEO_N4_EPISODES } from "./videos/video-n4";
import { VIDEO_N4_EXTRA_EPISODES } from "./videos/video-n4-extra";
import { VIDEO_N3_EPISODES } from "./videos/video-n3";
import { VIDEO_N3_EXTRA_EPISODES } from "./videos/video-n3-extra";
import { VIDEO_N2_EPISODES } from "./videos/video-n2";
import { VIDEO_N2_EXTRA_EPISODES } from "./videos/video-n2-extra";
import { VIDEO_N1_EPISODES } from "./videos/video-n1";
import { VIDEO_N1_EXTRA_EPISODES } from "./videos/video-n1-extra";
import type { VideoEpisode } from "./videos/video-types";

export {
  ROLE_META,
  VIDEO_LEVEL_META,
  type VideoWordToken,
  type VideoSentenceLine,
  type VideoQuizQuestion,
  type VideoEpisode,
} from "./videos/video-types";

const MERGED_N5_EPISODES: VideoEpisode[] = [
  ...VIDEO_N5_EPISODES,
  ...VIDEO_N5_EXTRA_EPISODES,
];
const MERGED_N4_EPISODES: VideoEpisode[] = [
  ...VIDEO_N4_EPISODES,
  ...VIDEO_N4_EXTRA_EPISODES,
];
const MERGED_N3_EPISODES: VideoEpisode[] = [
  ...VIDEO_N3_EPISODES,
  ...VIDEO_N3_EXTRA_EPISODES,
];
const MERGED_N2_EPISODES: VideoEpisode[] = [
  ...VIDEO_N2_EPISODES,
  ...VIDEO_N2_EXTRA_EPISODES,
];
const MERGED_N1_EPISODES: VideoEpisode[] = [
  ...VIDEO_N1_EPISODES,
  ...VIDEO_N1_EXTRA_EPISODES,
];

export const VIDEO_EPISODES_BY_LEVEL: Record<JlptLevel, VideoEpisode[]> = {
  N5: MERGED_N5_EPISODES,
  N4: MERGED_N4_EPISODES,
  N3: MERGED_N3_EPISODES,
  N2: MERGED_N2_EPISODES,
  N1: MERGED_N1_EPISODES,
};

export const VIDEO_EPISODES: VideoEpisode[] = [
  ...MERGED_N5_EPISODES,
  ...MERGED_N4_EPISODES,
  ...MERGED_N3_EPISODES,
  ...MERGED_N2_EPISODES,
  ...MERGED_N1_EPISODES,
];
