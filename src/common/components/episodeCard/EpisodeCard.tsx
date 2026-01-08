import React from 'react'
import './EpisodeCard.style.css'
import moment from 'moment'
import PlayButton from '../play/PlayButton';
import { Typography } from '@mui/material';

interface CardProps {
    name: string;
    image: string;
    releaseDate: string;
    duration: number;
};

const EpisodeCard = ({image, name, releaseDate, duration}: CardProps) => {
  return (
    <div className='episodeCardContainer'>
      <img src={image}></img>
      <div className='playButton'><PlayButton></PlayButton></div>
      <Typography className='nameTypo' marginTop={'10px'} fontWeight={700}>{name}</Typography>
      <Typography className='releaseTypo' marginTop={'10px'}>{releaseDate === undefined ? '' : `${releaseDate} • `}${moment(duration).format('mm:ss')}</Typography>
    </div>
  )
}

export default EpisodeCard
