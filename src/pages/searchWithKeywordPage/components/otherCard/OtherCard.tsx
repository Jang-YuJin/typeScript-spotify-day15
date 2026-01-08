import React from 'react'
import './OtherCard.style.css'
import PlayButton from '../../../../common/components/play/PlayButton'
import { Typography } from '@mui/material'
import moment from 'moment';

interface OtherCardProps {
    image: string | undefined;
    name: string | undefined;
    info: string | undefined;
}

const OtherCard = ({image, name, info}: OtherCardProps) => {
  return (
    <div className='otherCardContainer'>
      <img src={image ? image : '/noimg.png'} className={image ? '' : 'noimg'}></img>
      <div className='playButton'><PlayButton></PlayButton></div>
      <Typography className='nameTypo' marginTop={'10px'} fontWeight={700} fontSize={'lager'}>{name}</Typography>
      <Typography className='artistTypo' marginTop={'10px'}>{info}</Typography>
    </div>
  )
}

export default OtherCard
