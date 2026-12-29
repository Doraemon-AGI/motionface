import type {FC} from 'react';
import {Composition} from 'remotion';
import {Motion} from './Motion';
import {PopupBook} from '../templates/ad1b3f0a-1770-4743-a28f-9a7ad9c378af/PopupBook';
import {CardGallery} from '../templates/4d16d9f6-2002-49f8-9b93-b7e3bb4b2c0e/CardGallery';
import {CardSplit} from '../templates/41c7c972-ab9f-42e2-8cd9-bd4382114bf1/CardSplit';
import {Fisheye} from '../templates/7f6a33d3-83e5-4c41-89fe-0910881e46c6/Fisheye';
import {PipHandoff} from '../templates/24c4cf6a-0746-47e5-8dfc-f1db46c13fad/PipHandoff';

export const Root: FC = () => (
  <>
    <Composition
      id="4d16d9f6-2002-49f8-9b93-b7e3bb4b2c0e"
      component={CardGallery}
      durationInFrames={776}
      fps={60}
      width={1920}
      height={1080}
    />
    <Composition
      id="41c7c972-ab9f-42e2-8cd9-bd4382114bf1"
      component={CardSplit}
      durationInFrames={87}
      fps={30}
      width={1280}
      height={720}
    />
    <Composition
      id="7f6a33d3-83e5-4c41-89fe-0910881e46c6"
      component={Fisheye}
      durationInFrames={60}
      fps={30}
      width={1080}
      height={1102}
    />
    <Composition
      id="24c4cf6a-0746-47e5-8dfc-f1db46c13fad"
      component={PipHandoff}
      durationInFrames={92}
      fps={30}
      width={1920}
      height={1080}
    />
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
