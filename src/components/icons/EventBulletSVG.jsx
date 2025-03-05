const EventBulletSVG = ({classes}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 19 18"
      fill="none"
      className={classes ?? 'size-6 max-sm:size-4'}
    >
      <path
        d="M12.1334 7.34504C13.4074 8.08062 13.4074 9.91957 12.1334 10.6552L4.49327 15.0662C3.77996 15.478 3.05737 14.5453 3.63432 13.9575C6.33613 11.2048 6.33614 6.79543 3.63432 4.04268C3.05738 3.45486 3.77997 2.52221 4.49327 2.93403L12.1334 7.34504Z"
        fill="#FF5300"
      ></path>
      <circle cx="17" cy="9" r="2" fill="#FF5300"></circle>
    </svg>
  );
};

export default EventBulletSVG;
