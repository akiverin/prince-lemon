import * as React from 'react';

import s from './Prince.module.scss';

export type Mood =
  | 'order'
  | 'thinking'
  | 'puzzled'
  | 'excited'
  | 'cooking'
  | 'feast'
  | 'wink'
  | 'surprise';

type Props = { mood: Mood };

const Prince: React.FC<Props> = ({ mood }) => {
  const puzzled = mood === 'puzzled';
  const happy = mood === 'feast' || mood === 'excited';
  const closed = mood === 'feast' || mood === 'cooking';
  const surprised = mood === 'surprise' || mood === 'thinking';
  const wink = mood === 'wink';

  return (
    <svg
      viewBox="0 0 210 202"
      width="100%"
      height="100%"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={s.root}
      data-mood={mood}
      stroke="#112b54"
      strokeWidth="3.7"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <ellipse
        cx="102"
        cy="191"
        rx="57"
        ry="5.4"
        fill="#112b54"
        opacity=".18"
        stroke="none"
        className={s.root__shadow}
      />
      <g key={mood} className={s.root__pose}>
        <g className={s.root__body}>
          <path
            fill="#d43331"
            d="M74 136Q44 148 35 176Q50 186 79 181L136 180Q157 181 167 173Q147 144 129 139Z"
          />
          <path
            stroke="#ffda3c"
            strokeWidth="4"
            d="M41 174Q66 184 95 174M162 172L142 177"
          />
          <path fill="#2149ce" d="M80 134L73 167Q99 180 126 165L120 136Z" />
          <path d="M84 169L81 179M115 170L118 179" strokeWidth="6" />
          <path
            fill="#112b54"
            d="M86 185Q88 172 73 175Q58 176 57 186Q65 192 86 185ZM115 185Q113 172 128 175Q143 176 144 186Q128 192 115 185Z"
          />
          <path
            stroke="#fffef9"
            strokeWidth="3"
            d="M64 183L69 180M133 180L137 183"
          />
          <path
            d="M67 135Q41 129 32 154M127 136Q151 156 166 128"
            strokeWidth="6"
          />
          <g className={s.root__hand}>
            <path
              fill="#fffef9"
              d="M41 156C43 143 33 143 32 150C27 136 19 144 21 149C8 143 6 155 16 158C6 163 18 175 29 168Q43 168 41 156Z"
            />
            <path d="M23 155Q30 154 31 160" strokeWidth="2.7" />
          </g>
          <g className={s.root__spoon}>
            <path
              fill="#ffb627"
              d="M174 101Q159 91 175 69Q187 55 194 70C201 89 189 101 182 102L171 150Q164 158 160 147Z"
            />
            <path
              d="M175 89Q171 78 183 71"
              strokeWidth="4.5"
              stroke="#fffce1"
            />
            <path
              fill="#fffef9"
              d="M153 134Q147 122 153 116Q159 107 165 114Q168 108 180 113Q188 119 183 124C192 134 180 143 168 140Q158 140 153 134Z"
            />
            <path
              d="M164 114Q172 121 161 125M184 124L177 123M184 132L177 131"
              strokeWidth="2.7"
            />
            <path
              d="M196 39Q196 51 207 52Q197 54 195 64Q193 53 183 52Q195 50 196 39"
              strokeWidth="2"
              fill="#fffef9"
              className={s.root__spark}
            />
          </g>
          <g className={s.root__head}>
            <g className={s.root__leaf}>
              <path fill="#60bd51" d="M101 54Q106 20 157 22Q144 59 101 54Z" />
              <path
                d="M103 53L141 31M119 44L120 35M125 40L135 41"
                strokeWidth="2.6"
              />
            </g>
            <path
              fill="#ffcf25"
              d="M29 79C32 37 166 31 172 76Q178 125 118 144Q101 158 85 144Q32 134 29 79Z"
            />
            <path
              fill="#ffa521"
              stroke="none"
              d="M36 101Q82 152 148 119Q131 139 115 142Q101 154 86 142Q49 134 36 101"
            />
            <ellipse cx="100.5" cy="73" rx="71.5" ry="30" fill="#ffe561" />
            <ellipse
              cx="100"
              cy="72.7"
              rx="64"
              ry="24.4"
              fill="#fff9d9"
              strokeWidth="2.2"
            />
            <g transform="translate(100 73) scale(1 .35)" stroke="none">
              {Array.from({ length: 9 }, (_, i) => (
                <g key={i} transform={'rotate(' + (i * 40 + 4) + ')'}>
                  <path
                    d="M-2 -10L-17 -51Q-19 -58 -13 -59Q0 -62 13 -59Q18 -58 16 -51L3 -10Q0 -6 -2 -10"
                    fill={i % 2 ? '#ffca1e' : '#ffe445'}
                  />
                  <path d="M-9 -51L-4 -33" stroke="#fff5aa" strokeWidth="4" />
                </g>
              ))}
            </g>
            <path
              d="M47 74Q47 69 58 66M142 60L147 62"
              stroke="#fffef9"
              strokeWidth="4"
            />
            <g className={s.root__crown}>
              <g transform="rotate(-14 76 44)">
                <path
                  fill="#ffb219"
                  d="M53 57L44 20L65 32L76 11L90 32L108 18L100 57Q76 63 53 57Z"
                />
                <path
                  fill="#ffe755"
                  stroke="none"
                  d="M53 32L66 40L76 20L89 40L101 30L98 45Q76 48 55 45Z"
                />
                <path d="M52 48Q78 52 102 47" strokeWidth="2.7" />
                <g fill="#ff604c" strokeWidth="3.2">
                  <circle cx="44" cy="20" r="4.7" />
                  <circle cx="76" cy="11" r="5.2" />
                  <circle cx="108" cy="18" r="4.7" />
                </g>
                <path
                  d="M76 30L82 38L76 45L70 38Z"
                  fill="#2452dc"
                  strokeWidth="2.2"
                />
                <path d="M59 53L66 54" stroke="#fffef9" strokeWidth="2.6" />
              </g>
            </g>
            <g className={s.root__face}>
              <path d="M57 119h7M137 119h7" stroke="#fc6746" strokeWidth="8" />
              <g className={s.root__eyes}>
                {closed || wink ? (
                  <path d="M68 116Q74 105 81 116" />
                ) : (
                  <ellipse
                    cx="76"
                    cy="113"
                    rx="4.5"
                    ry="7"
                    stroke="none"
                    fill="#112b54"
                  />
                )}
                {closed ? (
                  <path d="M119 116Q126 105 132 116" />
                ) : (
                  <ellipse
                    cx="125"
                    cy="113"
                    rx="4.5"
                    ry="7"
                    stroke="none"
                    fill="#112b54"
                  />
                )}
              </g>
              {puzzled && (
                <path d="M65 105L78 100M119 104L131 108" strokeWidth="3" />
              )}
              <g className={s.root__mouth}>
                {puzzled ? (
                  <path d="M91 126Q96 118 101 124T111 121" />
                ) : surprised ? (
                  <ellipse cx="101" cy="123" rx="5" ry="6.7" fill="#112b54" />
                ) : happy ? (
                  <g>
                    <path
                      d="M88 116Q101 119 114 116Q112 133 101 133Q90 133 88 116Z"
                      fill="#112b54"
                    />
                    <path
                      d="M94 127Q101 121 108 127Q102 136 94 127"
                      fill="#ff7954"
                      stroke="none"
                    />
                  </g>
                ) : (
                  <path d="M91 119Q100 132 111 119" />
                )}
              </g>
            </g>
          </g>
          <path
            fill="#ff513d"
            d="M100 150Q74 133 76 146L77 158Q80 165 100 155Q122 166 123 157L124 144Q123 136 100 150Z"
          />
          <circle fill="#ffda3c" cx="100" cy="151" r="6.5" strokeWidth="3" />
        </g>
        {puzzled && (
          <path
            className={s.root__mark}
            d="M12 66Q10 52 23 53C37 53 36 65 27 69Q21 71 22 77M22 87V88"
            strokeWidth="6"
          />
        )}
        {happy && (
          <g strokeWidth="2.8" fill="#ff624c">
            <path
              className={s.root__heart}
              d="M23 66Q-2 58 6 47Q10 41 17 46Q21 37 28 42Q35 48 23 66Z"
            />
            <path
              className={s.root__heart}
              d="M167 44Q148 23 160 18Q165 16 170 22Q182 15 184 25Q184 34 167 44Z"
            />
          </g>
        )}
      </g>
    </svg>
  );
};

export default React.memo(Prince);
