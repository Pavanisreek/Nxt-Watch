import {Link} from 'react-router-dom'
import {formatDistanceToNow} from 'date-fns'
import ThemeContext from '../../context/ThemeContext'
import './index.css'

const TrendVideoCard = props => {
  const {videoDetails} = props
  const {
    publishedAt,
    thumbnailUrl,
    title,
    viewCount,
    channelName,
    channelProfileImageUrl,
    id,
  } = videoDetails

  return (
    <ThemeContext.Consumer>
      {value => {
        const {isDark} = value
        const textColor = isDark ? '#64748b' : '#231f20'

        const parsedDate = new Date(publishedAt)
        const publishedTime = formatDistanceToNow(parsedDate)

        return (
          <li className="videoPlayerr12">
            <Link
              className="videoPlayerr12"
              to={`/videos/${id}`}
              style={{textDecoration: 'none'}}
            >
              <img src={thumbnailUrl} alt="video thumbnail" className="imgMn" />

              <div className="abv">
                <img
                  src={channelProfileImageUrl}
                  alt="channel logo"
                  className="imgImg"
                />
                <div className="ass">
                  <p className="ppm" style={{color: textColor}}>
                    {title}
                  </p>
                  <p className="channelParam" style={{color: textColor}}>
                    {channelName}
                  </p>
                  <div className="ui">
                    <p className="ppm1" style={{color: textColor}}>
                      {viewCount}
                    </p>
                    <span className="vb">•</span>
                    <p className="ppm1" style={{color: textColor}}>
                      {publishedTime} ago
                    </p>
                  </div>
                </div>
              </div>
            </Link>
          </li>
        )
      }}
    </ThemeContext.Consumer>
  )
}

export default TrendVideoCard
