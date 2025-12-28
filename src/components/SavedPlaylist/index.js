import {CgPlayListAdd} from 'react-icons/cg'

import ThemeContext from '../../context/ThemeContext'
import Header from '../Header'
import Navbar from '../Navbar'

import './index.css'
import TrendVideoCard from '../TrendVideoCard'

const SavedPlaylist = () => (
  <ThemeContext.Consumer>
    {value => {
      const {isDark, savedVideos} = value

      const bgColor = isDark ? '#0f0f0f' : '#f9f9f9'
      const bgColorr = isDark ? '#181818' : '#ebebeb'
      const bgCol = isDark ? '#0f0f0f' : '#cbd5e1'
      const textColor = isDark ? '#f9f9f9' : '#231f20'
      const headingColor = isDark ? '#f1f5f9' : '#1e293b'
      const noteColor = isDark ? '#e2e8f0' : '#475569'

      return (
        <>
          <Header />

          <div
            className="savedd"
            data-testid="savedVideos"
            style={{backgroundColor: bgColor}}
          >
            <div className="c1">
              <Navbar />
            </div>
            <div className="saved" style={{backgroundColor: bgColor}}>
              <div className="saved1" style={{backgroundColor: bgColorr}}>
                <div className="saveIcon" style={{backgroundColor: bgCol}}>
                  <CgPlayListAdd color="#ff0000" size={35} />
                </div>
                <h1 className="savedHead" style={{color: textColor}}>
                  Saved Videos
                </h1>
              </div>
              {savedVideos.length > 0 ? (
                <ul className="ulConn1">
                  {savedVideos.map(e => (
                    <TrendVideoCard key={e.id} videoDetails={e} />
                  ))}
                </ul>
              ) : (
                <div className="noSaved">
                  <img
                    className="noImg"
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-saved-videos-img.png"
                    alt="no saved videos"
                  />
                  <h1 className="noHead" style={{color: headingColor}}>
                    No saved videos found
                  </h1>
                  <p className="noPara" style={{color: noteColor}}>
                    You can save your videos while watching them
                  </p>
                </div>
              )}
            </div>
          </div>
        </>
      )
    }}
  </ThemeContext.Consumer>
)

export default SavedPlaylist
