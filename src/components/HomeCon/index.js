import ThemeAndVideoContext from '../../context/ThemeContext'
import HomeVideos from '../HomeVideos'

const HomeCon = props => {
  const {videosData, onRetry} = props
  const videosCount = videosData.length

  const onClickRetry = () => {
    onRetry()
  }

  return (
    <ThemeAndVideoContext.Consumer>
      {value => {
        const {isDarkTheme} = value
        const headingColor = isDarkTheme ? '#f1f5f9' : '#1e293b'
        const noteColor = isDarkTheme ? '#e2e8f0' : '#475569'

        return videosCount > 0 ? (
          <ul className="ull12">
            {videosData.map(eachVideo => (
              <HomeVideos videoDetails={eachVideo} key={eachVideo.id} />
            ))}
          </ul>
        ) : (
          <div className="failure">
            <img
              className="failureImg"
              src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
              alt="no videos"
            />
            <h1 className="failureHead" style={{color: headingColor}}>
              No Search results found
            </h1>
            <p className="failurePara" style={{color: noteColor}}>
              Try different keywords or remove search filter
            </p>
            <button className="failureBut" type="button" onClick={onClickRetry}>
              Retry
            </button>
          </div>
        )
      }}
    </ThemeAndVideoContext.Consumer>
  )
}

export default HomeCon
