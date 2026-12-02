// Index file for Facebook Reels poster thumbnails
import reel1 from './reel-1.webp';
import reel2 from './reel-2.webp';
import reel3 from './reel-3.webp';
import reel4 from './reel-4.webp';
import reel5 from './reel-5.webp';
import reel6 from './reel-6.webp';
import reel7 from './reel-7.webp';
import reel8 from './reel-8.webp';
import reel9 from './reel-9.webp';
import reel10 from './reel-10.webp';
import reel11 from './reel-11.webp';
import reel12 from './reel-12.webp';
import reel13 from './reel-13.webp';
import reel14 from './reel-14.webp';
import reel15 from './reel-15.webp';
import reel16 from './reel-16.webp';
import reel17 from './reel-17.webp';
import reel18 from './reel-18.webp';
import reel19 from './reel-19.webp';
import reel20 from './reel-20.webp';
import reel21 from './reel-21.webp';
import reel22 from './reel-22.webp';
import reel23 from './reel-23.webp';
import reel24 from './reel-24.webp';

export const reelsPosters = {
  1: reel1,
  2: reel2,
  3: reel3,
  4: reel4,
  5: reel5,
  6: reel6,
  7: reel7,
  8: reel8,
  9: reel9,
  10: reel10,
  11: reel11,
  12: reel12,
  13: reel13,
  14: reel14,
  15: reel15,
  16: reel16,
  17: reel17,
  18: reel18,
  19: reel19,
  20: reel20,
  21: reel21,
  22: reel22,
  23: reel23,
  24: reel24
};

export const getReelPoster = (id) => reelsPosters[id] || reel1;
