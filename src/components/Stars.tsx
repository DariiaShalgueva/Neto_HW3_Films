import React, { type FC } from 'react';
import Star from './Star';

interface StarsProps {
  count?: number;
}

const Stars: FC<StarsProps> = ({ count = 0 }) => {
  if (typeof count !== 'number' || count < 1 || count > 5) {
    return null;
  }

  const stars = Array.from({ length: count }, (_, index) => (
    <li key={index}>
      <Star />
    </li>
  ));

  return (
    <ul className="card-body-stars u-clearfix">
      {stars}
    </ul>
  );
};

export default Stars;