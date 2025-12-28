import {Link} from 'react-router-dom'
import ThemeContext from '../../context/ThemeContext'

import './index.css'

const GameCard = props => {
  const {videoDetails} = props

  const {id, title, thumbnailUrl, viewCount} = videoDetails

  return (
    <ThemeContext.Consumer>
      {value => {
        const {isDark} = value
        const textColor = isDark ? '#f9f9f9' : '#231f20'
        const cc = isDark ? '#f9f9f9' : '#212121'

        return (
          <li className="liConn">
            <Link
              to={`/videos/${id}`}
              style={{textDecoration: 'none', color: textColor}}
            >
              <img
                src={thumbnailUrl}
                alt="video thumbnail"
                className="liImg1"
              />
              <div>
                <p className="ad" style={{color: cc}}>
                  {title}
                </p>
                <p className="ad" style={{color: cc}}>
                  {viewCount} Watching Worldwide
                </p>
              </div>
            </Link>
          </li>
        )
      }}
    </ThemeContext.Consumer>
  )
}

export default GameCard
