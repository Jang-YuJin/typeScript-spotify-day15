import React from 'react'
import { SimplifiedEpisode, Track } from '../../../../models/track'
import { SimplifiedAlbumObject } from '../../../../models/album'
import { Artist } from '../../../../models/artist'
import { SimplifiedPlaylistObject } from '../../../../models/playlist'
import './TopResult.style.css'
import PlayButton from '../../../../common/components/play/PlayButton'

interface TopResultProps {
    topResult: Track | SimplifiedAlbumObject | Artist | SimplifiedEpisode | SimplifiedPlaylistObject | undefined;
}

const TopResult = ({topResult}: TopResultProps) => {
  const isArtist = (topResult: Track | SimplifiedAlbumObject | Artist | SimplifiedEpisode | SimplifiedPlaylistObject | undefined): topResult is Artist => {
    return topResult !== undefined && topResult.type === 'artist'; 
  };
  const isTrack = (topResult: Track | SimplifiedAlbumObject | Artist | SimplifiedEpisode | SimplifiedPlaylistObject | undefined): topResult is Track => {
    return topResult !== undefined && topResult.type === 'track'; 
  };

  const isAlbum = (topResult: Track | SimplifiedAlbumObject | Artist | SimplifiedEpisode | SimplifiedPlaylistObject | undefined): topResult is SimplifiedAlbumObject => {
    return topResult !== undefined && topResult.type === 'album'; 
  };

  const isEpisode = (topResult: Track | SimplifiedAlbumObject | Artist | SimplifiedEpisode | SimplifiedPlaylistObject | undefined): topResult is SimplifiedEpisode => {
    return topResult !== undefined && topResult.type === 'episode'; 
  };

  const isPlaylist = (topResult: Track | SimplifiedAlbumObject | Artist | SimplifiedEpisode | SimplifiedPlaylistObject | undefined): topResult is SimplifiedPlaylistObject => {
    return topResult !== undefined && topResult.type === 'playlist'; 
  };

  return (
    <div className='topResultContainer'>
      <div className='playButton'>
        <PlayButton></PlayButton>
      </div>
      <img src={isTrack(topResult) ? (topResult.album?.images[0].url ? topResult.album?.images[0].url : '/noimg.png') : (topResult?.images?.[0].url ? topResult?.images?.[0].url : '/noimg.png')} className={isArtist(topResult) ? 'artistTopResultImg': 'topResultImg'}></img>
      <div className='topResultTitle'>
        {topResult?.name}
      </div>
      <div className='topResultSubTitle'>
          {isArtist(topResult) ? `아티스트` : ''}
          {isTrack(topResult) ? `곡 • ${topResult.artists?.[0].name}` : ''}
          {isAlbum(topResult) ? `앨범 • ${topResult?.artists[0].name}` : ''}
          {isEpisode(topResult) ? `에피소드 • ${topResult?.release_date}` : ''}
          {isPlaylist(topResult) ? `플레이리스트 • ${topResult?.owner?.display_name}` : ''}
      </div>
    </div>
  )
}

export default TopResult
