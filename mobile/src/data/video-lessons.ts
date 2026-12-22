import type { JlptLevel } from '@/src/types';
import { VIDEO_N5_EPISODES } from "./videos/video-n5";
import { VIDEO_N4_EPISODES } from "./videos/video-n4";
import { VIDEO_N3_EPISODES } from "./videos/video-n3";
import { VIDEO_N2_EPISODES } from "./videos/video-n2";
import { VIDEO_N1_EPISODES } from "./videos/video-n1";
import type { VideoEpisode } from "./videos/video-types";

export {
  ROLE_META,
  VIDEO_LEVEL_META,
  type VideoWordToken,
  type VideoSentenceLine,
  type VideoQuizQuestion,
  type VideoEpisode,
} from "./videos/video-types";

export const VIDEO_EPISODES_BY_LEVEL: Record<JlptLevel, VideoEpisode[]> = {
  N5: VIDEO_N5_EPISODES,
  N4: VIDEO_N4_EPISODES,
  N3: VIDEO_N3_EPISODES,
  N2: VIDEO_N2_EPISODES,
  N1: VIDEO_N1_EPISODES,
};

export const VIDEO_EPISODES: VideoEpisode[] = [
  ...VIDEO_N5_EPISODES,
  ...VIDEO_N4_EPISODES,
  ...VIDEO_N3_EPISODES,
  ...VIDEO_N2_EPISODES,
  ...VIDEO_N1_EPISODES,
];
