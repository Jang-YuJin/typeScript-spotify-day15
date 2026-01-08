import React from 'react'
import useSearchItem from '../../../hooks/useSearchItem';
import { SEARCH_TYPE, SearchResponse } from '../../../models/search';
import Loading from '../../../common/components/loading/Loading';
import ErrorMessage from '../../../common/components/error/ErrorMessage';
import { Grid, Typography } from '@mui/material';
import Card from '../../../common/components/card/Card';
import { SimplifiedEpisode, Track } from '../../../models/track';
import { SimplifiedAlbumObject } from '../../../models/album';
import { Artist } from '../../../models/artist';
import { SimplifiedPlaylistObject } from '../../../models/playlist';

const MusicList = () => {
  const {data, error, isLoading} = useSearchItem({
    q: 'k-pop',
    type: [SEARCH_TYPE.Track, SEARCH_TYPE.Album]
  });

  if(isLoading){
    return <Loading></Loading>;
  }

  if(error){
    return <ErrorMessage errorMessage={error.message}></ErrorMessage>
  }

  if(data?.pages[0] === null || data?.pages[0] === undefined){
    return ;
  }

  const musicList = Object.keys(data.pages[0]);



  return (
    <div>
      {musicList.map((music) => {
          const list = data.pages[0][music as keyof SearchResponse];
          if(list === null || list === undefined) {
            return ;
          }
          
          return (
          <div>
            <Typography variant='h1' paddingTop={'8px'} marginBottom={'10px'}>{music.toUpperCase()}</Typography>
            <Grid container spacing={2} mx={3}>
            {list && list.items.length > 0
            ? list.items.map((item) => {
                const isTrack = (item: Track | SimplifiedAlbumObject | Artist | SimplifiedEpisode | SimplifiedPlaylistObject | undefined): item is Track => {
                  return item !== undefined && item.type === 'track'; 
                };
                const isAlbum = (item: Track | SimplifiedAlbumObject | Artist | SimplifiedEpisode | SimplifiedPlaylistObject | undefined): item is SimplifiedAlbumObject => {
                  return item !== undefined && item.type === 'album'; 
                };

              return (<Grid size={{xs:6, sm:3, md:3, lg:2}}><Card image={
                      (isTrack(item)
                        ? item.album?.images[0].url
                        : item.images?.[0].url)
                        ?? '/noimg.png'
                    } name={item.name ?? 'Unknown'} artistName={isTrack(item) ? item.artists?.[0].name : isAlbum(item) ? item.artists[0].name : 'Unknown'}></Card>
                    </Grid>)
            })
            : (<Typography variant='h2'>No data</Typography>)
            }
            </Grid>
          </div>
          )})
      }
    </div>
  )
}

export default MusicList