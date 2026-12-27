import * as React from 'react';

import type { ProductId } from 'entities/Recipe/model/types';
import Art from 'shared/ui/Art';

import s from './Cooking.module.scss';

const Cooking: React.FC<{ pieces: ProductId[] }> = ({ pieces }) => (
  <div className={s.root} role="status" aria-label="Готовим блюдо">
    <div className={s.root__steam}>
      <i />
      <i />
      <i />
    </div>
    <svg
      viewBox="0 0 240 200"
      fill="none"
      stroke="#112b54"
      strokeWidth="4.5"
      strokeLinejoin="round"
      strokeLinecap="round"
      className={s.root__pot}
    >
      <ellipse
        cx="120"
        cy="178"
        rx="74"
        ry="11"
        fill="#6784bc"
        opacity=".24"
        stroke="none"
      />
      <path
        fill="#ec4743"
        d="M48 104H23Q10 103 11 89Q13 80 25 86L53 92M192 104H217Q230 103 229 89Q227 80 215 86L187 92"
      />
      <path
        d="M42 79H198L190 146Q188 173 161 175H79Q52 173 50 146Z"
        fill="#ff604c"
      />
      <path
        d="M53 139Q54 170 78 172H160Q185 171 188 146L194 87H175L170 127Q167 154 143 155H84Q58 155 53 139"
        fill="#dd373e"
        stroke="none"
      />
      <path d="M62 101L64 122M65 132L66 134" strokeWidth="6" stroke="#fff0c4" />
      <ellipse cx="120" cy="80" rx="81" ry="13" fill="#9b2d37" />
      <ellipse cx="120" cy="82" rx="70" ry="8" fill="#ffc64c" stroke="none" />
      <path d="M39 80Q115 105 201 80" stroke="#fff9d5" strokeWidth="6" />
      <path d="M39 84Q116 109 201 84" />
      <g fill="#112b54" stroke="none">
        <ellipse cx="95" cy="126" rx="4" ry="6" />
        <ellipse cx="145" cy="126" rx="4" ry="6" />
      </g>
      <path d="M111 130Q120 144 129 130" strokeWidth="3.5" />
      <path d="M82 134H88M152 134H158" stroke="#ffbc96" strokeWidth="5" />
    </svg>
    {pieces.map((id) => (
      <div key={id} className={s.root__ingredient}>
        <Art name={id} />
      </div>
    ))}
    <svg
      viewBox="0 0 240 200"
      fill="none"
      stroke="#112b54"
      strokeWidth="4.5"
      strokeLinejoin="round"
      strokeLinecap="round"
      className={s.root__lid}
    >
      <path d="M106 47L102 37Q97 23 120 23T138 37L134 47" fill="#2356bd" />
      <path d="M110 31L118 30" stroke="white" strokeWidth="3" />
      <path d="M40 77C56 26 184 26 200 77Q120 95 40 77" fill="#fa5941" />
      <path
        d="M72 61Q83 52 107 51M63 68L64 67"
        stroke="#fff5d6"
        strokeWidth="5"
      />
      <path
        d="M39 74Q120 86 201 74Q214 79 201 85Q120 98 39 85Q26 79 39 74Z"
        fill="#ffcc45"
      />
    </svg>
    <div className={s.root__puff}>
      <i />
      <i />
      <i />
      <i />
      <i />
      <i />
    </div>
  </div>
);

export default Cooking;
