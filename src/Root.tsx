import type {FC} from 'react';
import {Composition} from 'remotion';
import {Motion} from './Motion';
import {PopupBook} from '../templates/ad1b3f0a-1770-4743-a28f-9a7ad9c378af/PopupBook';

export const Root: FC = () => (
  <>
    <Composition
      id="Motion"
      component={Motion}
      durationInFrames={120}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ad1b3f0a-1770-4743-a28f-9a7ad9c378af"
      component={PopupBook}
      durationInFrames={1146}
      fps={30}
      width={1920}
      height={1080}
    />
  </>
);
