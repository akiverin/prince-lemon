import * as React from 'react';

import decals from 'assets/fridge-decals.svg';
import Art from 'shared/ui/Art';
import IconLock from 'shared/ui/icons/IconLock';

import s from './Decal.module.scss';

const PRINTS = [
  {
    shape: 'M73 6C162 6 165 112 73 112S-16 6 73 6Z',
    motif: 'stack',
    arch: 36,
  },
  {
    shape:
      'M25 7H121Q139 7 139 25V93Q139 111 121 111H25Q7 111 7 93V25Q7 7 25 7Z',
    motif: 'crown',
    arch: 31,
  },
  {
    shape:
      'M60 6H120Q139 6 139 25V58Q139 112 86 112H26Q7 112 7 93V60Q7 6 60 6Z',
    motif: 'target',
    arch: 32,
  },
  {
    shape: 'M58 7H88A52 52 0 0 1 88 111H58A52 52 0 0 1 58 7Z',
    motif: 'album',
    arch: 35,
  },
];

type Props = {
  position: number;
  title: string;
  won: boolean;
  bowl: boolean;
};

const Decal: React.FC<Props> = ({ position, title, won, bowl }) => {
  const id = React.useId();
  const { shape, motif, arch } = PRINTS[position];
  const [heading, ...subheading] = title.toUpperCase().split(' ');

  return (
    <svg
      className={s.root}
      data-print={motif}
      data-won={won}
      viewBox="0 0 146 118"
      aria-hidden="true"
    >
      <defs>
        <path
          id={id + '-top'}
          d={`M12 ${arch + 9} Q73 ${55 - arch} 134 ${arch + 9}`}
        />
        <path
          id={id + '-base'}
          d={`M12 ${94 - arch / 2} Q73 ${94 + arch / 2} 134 ${94 - arch / 2}`}
        />
      </defs>
      {won && <path d={shape} className={s.root__edge} />}
      <path d={shape} className={s.root__face} />
      <text textAnchor="middle">
        <textPath href={'#' + id + '-top'} startOffset="50%">
          {heading}
        </textPath>
      </text>
      <text textAnchor="middle">
        <textPath href={'#' + id + '-base'} startOffset="50%">
          {subheading.join(' ')}
        </textPath>
      </text>
      {won ? (
        <>
          <path
            className={s.root__sparkles}
            d="M28 49Q29 58 36 59Q29 60 28 69Q27 60 20 59Q27 58 28 49ZM118 49Q119 58 126 59Q119 60 118 69Q117 60 110 59Q117 58 118 49Z"
          />
          {bowl ? (
            <svg x="44" y="32" width="58" height="52">
              <Art name="bowl" />
            </svg>
          ) : (
            <use
              href={decals + '#' + motif}
              x="43"
              y="35"
              width="60"
              height="46"
            />
          )}
        </>
      ) : (
        <svg x="56" y="41" width="34" height="34">
          <IconLock size="100%" stroke={2.3} />
        </svg>
      )}
    </svg>
  );
};

export default Decal;
