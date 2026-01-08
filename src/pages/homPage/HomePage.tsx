import React from 'react'
import NewReleases from './components/NewReleases'
import MusicList from './components/MusicList'
import './HomePage.style.css'
import useClientCredentialToken from '../../hooks/useClientCredentialToken'
import Loading from '../../common/components/loading/Loading'

const HomePage = () => {
  const token = useClientCredentialToken();

  if (!token) {
    return <Loading />;
  }

  return (
    <div className='homeContainer'>
      <NewReleases></NewReleases>
      <MusicList></MusicList>
    </div>
  )
}

export default HomePage