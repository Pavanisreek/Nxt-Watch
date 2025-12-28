import ReactPlayer from 'react-player'

import {AiOutlineLike, AiOutlineDislike} from 'react-icons/ai'
import {BiListPlus} from 'react-icons/bi'
import ThemeContext from '../../context/ThemeContext'
import './index.css'

const VideoPlayer = props => {
  const {videosData, isLiked, isDisLiked, clickLiked, clickDislike} = props

  return (
    <ThemeContext.Consumer>
      {value => {
        const {isDark, addVideo, savedVideos} = value
        const textColor = isDark ? '#64748b' : '#231f20'

        const likeIconColor = isLiked ? '#2563eb' : '#64748b'
        const dislikeIconColor = isDisLiked ? '#2563eb' : '#64748b'

        const onClickLiked = () => {
          clickLiked()
        }

        const onClickDisLiked = () => {
          clickDislike()
        }

        const isSaved = savedVideos.some(
          eachVideo => eachVideo.id === videosData.id,
        )

        const saveIconColor = isSaved ? '#2563eb' : textColor

        const onClickSaved = () => {
          const formattedVideo = {
            id: videosData.id,
            title: videosData.title,
            thumbnailUrl: videosData.thumbnailUrl,
            viewCount: videosData.viewCount,
            publishedAt: videosData.publishedAt,
            channelName: videosData.name,
            channelProfileImageUrl: videosData.profileImageUrl,
          }
          addVideo(formattedVideo)
        }

        return (
          <div className="videoPlayer" style={{color: textColor}}>
            <ReactPlayer url={videosData.videoUrl} controls width="100%" />
            <p style={{color: textColor}} className="pp">
              {videosData.title}
            </p>
            <div className="play">
              <p className="pp1">
                {videosData.viewCount} <span className="span"> &#8226; </span>
                {videosData.publishedAt}
              </p>
            </div>
            <div className="butCon">
              <div className="butt1">
                <button
                  type="button"
                  style={{color: likeIconColor}}
                  className="iicon"
                  onClick={onClickLiked}
                >
                  <AiOutlineLike size={25} />
                  <p className="pp23">Like</p>
                </button>
              </div>
              <div className="butt1">
                <button
                  type="button"
                  className="iicon"
                  style={{color: dislikeIconColor}}
                  onClick={onClickDisLiked}
                >
                  <AiOutlineDislike size={25} />
                  <p className="pp23">Dislike</p>
                </button>
              </div>
              <div className="butt1">
                <button
                  type="button"
                  className="iicon"
                  style={{color: saveIconColor}}
                  onClick={onClickSaved}
                >
                  <BiListPlus size={25} />
                  <p className="pp23">{isSaved ? 'Saved' : 'Save'}</p>
                </button>
              </div>
            </div>
            <hr className="hr" />
            <div className="channel">
              <img
                className="channelImg"
                src={videosData.profileImageUrl}
                alt="channel logo"
              />
              <div className="channel1">
                <p className="channelPara" style={{color: textColor}}>
                  {videosData.name}
                </p>
                <p className="channelPara1" style={{color: textColor}}>
                  {videosData.subscriberCount} subscribers
                </p>
                <p className="channelPara11" style={{color: textColor}}>
                  {videosData.description}
                </p>
              </div>
            </div>
          </div>
        )
      }}
    </ThemeContext.Consumer>
  )
}

export default VideoPlayer
