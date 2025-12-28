
import {formatDistanceToNow} from 'date-fns'
import {Link} from 'react-router-dom'
import ThemeContext from '../../context/ThemeContext'
import './index.css'

const HomeVideos = props => {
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

  const formatDate = new Date(publishedAt)
  const newDate = formatDistanceToNow(formatDate)

  return (
    <ThemeContext.Consumer>
      {value => {
        const {isDark} = value
        const textColor = isDark ? '#f9f9f9' : '#231f20'

        return (
          <li className="liCon">
            <Link to={`/videos/${id}`} style={{textDecoration: 'none'}}>
              <img src={thumbnailUrl} alt="video thumbnail" className="liImg" />
              <div className="an">
                <img
                  className="mn"
                  src={channelProfileImageUrl}
                  alt="channel logo"
                />
                <div>
                  <p className="amn" style={{color: textColor}}>
                    {title}
                  </p>
                  <p className="amnn" style={{color: textColor}}>
                    {channelName}
                  </p>

                  <p className="amnnn" style={{color: textColor}}>
                    {viewCount} views<span className="dot"> &#8226; </span>
                    {newDate} ago
                  </p>
                </div>
              </div>
            </Link>
          </li>
        )
      }}
    </ThemeContext.Consumer>
  )
}

export default HomeVideos
