import type {FC} from 'react';
import {Composition} from 'remotion';
import {Motion} from './Motion';

export const Root: FC = () => (
  <Composition
    id="Motion"
    component={Motion}
    durationInFrames={120}
    fps={30}
    width={1080}
    height={1920}
  />
);
